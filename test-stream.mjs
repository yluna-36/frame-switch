import assert from 'node:assert/strict';
import { original } from './stream.mjs';

const realFetch = globalThis.fetch;
const realResponse = globalThis.Response;

class FakeResponse {
  constructor(body = '', init = {}) {
    this.status = init.status ?? 200;
    this.ok = this.status >= 200 && this.status < 300;
    if (body instanceof Uint8Array) {
      this._bytes = new Uint8Array(body);
    } else if (body instanceof ArrayBuffer) {
      this._bytes = new Uint8Array(body.slice(0));
    } else {
      this._bytes = new TextEncoder().encode(String(body));
    }
  }
  async json() {
    return JSON.parse(new TextDecoder().decode(this._bytes));
  }
  async arrayBuffer() {
    return this._bytes.slice().buffer;
  }
}

function deferred() {
  let resolve, reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function installMock(handler) {
  const calls = [];
  const previousFetch = globalThis.fetch;
  const previousResponse = globalThis.Response;
  globalThis.Response = FakeResponse;
  globalThis.fetch = (input, init) => {
    const path = typeof input === 'string' ? input : input.url;
    calls.push(path);
    return handler(path, init);
  };
  return {
    calls,
    restore() {
      globalThis.fetch = previousFetch;
      globalThis.Response = previousResponse;
    },
  };
}

// Creates a fetch mock whose fragment requests stay pending until the test
// explicitly resolves them, so completion order is deterministic.
function makeFragmentController(fragments, indexResponse) {
  const pending = new Map();
  const waiters = new Map();

  function waitForRequest(i) {
    if (pending.has(i)) return Promise.resolve();
    return new Promise((resolve) => {
      const list = waiters.get(i) ?? [];
      list.push(resolve);
      waiters.set(i, list);
    });
  }

  async function resolveFragment(i, bytes = fragments[i]) {
    await waitForRequest(i);
    const gate = pending.get(i);
    pending.delete(i);
    gate.resolve(new FakeResponse(bytes, { status: 200 }));
  }

  function handler(path) {
    if (path === './film/original.json') {
      return typeof indexResponse === 'function'
        ? indexResponse()
        : Promise.resolve(new FakeResponse(indexResponse, { status: 200 }));
    }
    const match = /^\.\/film\/s(\d{2})\.m4s$/.exec(path);
    assert.ok(match, `unexpected fetch path: ${path}`);
    const i = Number(match[1]);
    assert.ok(i < fragments.length, `unexpected fragment index: ${i}`);
    const gate = deferred();
    pending.set(i, gate);
    const list = waiters.get(i);
    if (list) {
      waiters.delete(i);
      for (const wake of list) wake();
    }
    return gate.promise;
  }

  return { handler, waitForRequest, resolveFragment, pending };
}

function concatBytes(parts) {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

async function testSuccessConcatProgressAndMime() {
  const slices = [
    [2, 4],
    [1, 5],
    [3, 6],
    [0, 3],
  ];
  const head = Uint8Array.from([0x01, 0x02]);
  const end = Uint8Array.from([0xfe, 0xff]);

  const payloads = [];
  const fragments = slices.map(([offset, len], i) => {
    const full = new Uint8Array(len).fill(0xa0 + i);
    const payload = new Uint8Array(len - offset);
    for (let j = 0; j < payload.length; j++) payload[j] = (0x10 * (i + 1) + j) & 0xff;
    full.set(payload, offset);
    payloads.push(payload);
    return full;
  });

  const expected = concatBytes([head, ...payloads, end]);
  const index = {
    slices,
    head: Buffer.from(head).toString('base64'),
    end: Buffer.from(end).toString('base64'),
    size: expected.length,
  };

  const controller = makeFragmentController(fragments, JSON.stringify(index));
  const mock = installMock(controller.handler);
  try {
    const updates = [];
    const promise = original((done, total) => updates.push([done, total]));

    await controller.waitForRequest(0);
    await controller.waitForRequest(1);

    // Complete out of order: 1, 0, 3, 2.
    await controller.resolveFragment(1);
    await controller.waitForRequest(2);
    await controller.resolveFragment(0);
    await controller.waitForRequest(3);
    await controller.resolveFragment(3);
    await controller.resolveFragment(2);

    const blob = await promise;

    assert.deepEqual(updates, [
      [1, 4],
      [2, 4],
      [3, 4],
      [4, 4],
    ]);
    assert.equal(blob.type, 'video/mp4');
    assert.equal(blob.size, expected.length);
    assert.deepEqual(
      mock.calls,
      [
        './film/original.json',
        './film/s00.m4s',
        './film/s01.m4s',
        './film/s02.m4s',
        './film/s03.m4s',
      ],
    );

    const actual = new Uint8Array(await blob.arrayBuffer());
    assert.equal(actual[0], head[0], 'first byte');
    assert.equal(actual[actual.length - 1], end[end.length - 1], 'last byte');
    assert.deepEqual(actual, expected, 'concatenated bytes in slice order');
  } finally {
    mock.restore();
  }
}

async function testIndexFailure() {
  const mock = installMock(() => Promise.resolve(new FakeResponse('', { status: 404 })));
  try {
    let updateCalled = false;
    await assert.rejects(
      original(() => {
        updateCalled = true;
      }),
      /index missing/,
    );
    assert.equal(updateCalled, false);
    assert.deepEqual(mock.calls, ['./film/original.json']);
  } finally {
    mock.restore();
  }

  const networkMock = installMock(() => Promise.reject(new Error('offline')));
  try {
    await assert.rejects(original(() => {}), /offline/);
  } finally {
    networkMock.restore();
  }
}

async function testFragmentLengthFailure() {
  const slices = [
    [0, 3],
    [1, 4],
  ];
  const fragments = [new Uint8Array([1, 2, 3]), new Uint8Array([9, 4, 5, 6])];
  const index = {
    slices,
    head: '',
    end: '',
    size: 99,
  };
  const controller = makeFragmentController(fragments, JSON.stringify(index));
  const mock = installMock(controller.handler);
  try {
    const updates = [];
    const promise = original((done, total) => updates.push([done, total]));
    const rejection = assert.rejects(promise, /incomplete fragment 1/);

    await controller.waitForRequest(0);
    await controller.waitForRequest(1);
    await controller.resolveFragment(0);
    await controller.resolveFragment(1, new Uint8Array([9, 4, 5]));

    await rejection;
    assert.deepEqual(updates, [[1, 2]]);
  } finally {
    mock.restore();
  }
}

async function testFinalSizeFailure() {
  const slices = [
    [1, 3],
    [2, 4],
  ];
  const head = Uint8Array.from([0xaa, 0xbb]);
  const end = Uint8Array.from([0xcc]);
  const fragments = [
    new Uint8Array([0x00, 0x11, 0x12]),
    new Uint8Array([0x00, 0x00, 0x21, 0x22]),
  ];
  const expected = concatBytes([
    head,
    new Uint8Array([0x11, 0x12]),
    new Uint8Array([0x21, 0x22]),
    end,
  ]);
  const index = {
    slices,
    head: Buffer.from(head).toString('base64'),
    end: Buffer.from(end).toString('base64'),
    size: expected.length + 1,
  };
  const controller = makeFragmentController(fragments, JSON.stringify(index));
  const mock = installMock(controller.handler);
  try {
    const updates = [];
    const promise = original((done, total) => updates.push([done, total]));
    const rejection = assert.rejects(promise, /incomplete film/);

    await controller.waitForRequest(0);
    await controller.waitForRequest(1);
    await controller.resolveFragment(0);
    await controller.resolveFragment(1);

    await rejection;
    assert.deepEqual(updates, [
      [1, 2],
      [2, 2],
    ]);
  } finally {
    mock.restore();
  }
}

try {
  await testSuccessConcatProgressAndMime();
  await testIndexFailure();
  await testFragmentLengthFailure();
  await testFinalSizeFailure();
  assert.equal(globalThis.fetch, realFetch, 'fetch restored');
  assert.equal(globalThis.Response, realResponse, 'Response restored');
  console.log('stream ok');
} finally {
  globalThis.fetch = realFetch;
  globalThis.Response = realResponse;
}

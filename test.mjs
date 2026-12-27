import './test-stream.mjs';
import {films, timecode, frameAt, seconds, cueAt, stage} from './films.mjs';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
let frames=0, cues=0;
for (const f of films) {
  const cover=await readFile(new URL('./covers/'+f.id+'.webp',import.meta.url));
  assert.equal(cover.toString('ascii',8,12),'WEBP');
  assert.equal(f.cues[0][0],0);
  assert.equal(stage(f).endsWith('#3d'), f.id!=='noa-xiexie');
  for (const [i,[n]] of f.cues.entries()) {
    assert.ok(n<f.frames);
    assert.equal(cueAt(f,n),i);
    assert.equal(cueAt(f,n-1),i-1);
    cues++;
  }
  for (let n=0;n<f.frames;n++) {
    assert.equal(frameAt(f,seconds(f,n)),n);
    frames++;
  }
  assert.equal(frameAt(f,-1),0);
  assert.equal(frameAt(f,Infinity),f.frames-1);
}
assert.equal(timecode(films[3],570),'00:23:18');
assert.equal(timecode(films[0],1723),'00:57:13');
assert.deepEqual([frames,cues],[8698,18]);
console.log({frames,cues});

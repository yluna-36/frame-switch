export const films = [
  {
    "id": "opera",
    "title": "社长，镜头还开着！",
    "fps": 30,
    "frames": 1800,
    "cues": [
      [
        0,
        "向导 · 歌剧院试拍"
      ],
      [
        462,
        "后台 · 一只拉环"
      ],
      [
        876,
        "登场 · 月亮车"
      ],
      [
        1517,
        "谢幕 · 四人合照"
      ]
    ]
  },
  {
    "id": "summer",
    "title": "按下夏天",
    "fps": 30,
    "frames": 2160,
    "cues": [
      [
        0,
        "乘风 · 海岸公路"
      ],
      [
        504,
        "午茶 · 神秘喷泉"
      ],
      [
        972,
        "开关 · 小渚，别按！"
      ],
      [
        1692,
        "星夜 · 再待一晚"
      ]
    ]
  },
  {
    "id": "newyear",
    "title": "再许一次愿",
    "fps": 30,
    "frames": 2040,
    "cues": [
      [
        0,
        "初诣 · 灯笼街"
      ],
      [
        408,
        "心愿 · 社长的红包"
      ],
      [
        984,
        "追逐 · 还我香火箱"
      ],
      [
        1422,
        "日出 · 睦月的秘密"
      ]
    ]
  },
  {
    "id": "noa-xiexie",
    "title": "诺亚的工位 ·《屑屑》",
    "fps": 24,
    "frames": 2698,
    "cues": [
      [
        0,
        "托腮发呆"
      ],
      [
        570,
        "伸个懒腰"
      ],
      [
        748,
        "趴一会儿"
      ],
      [
        1009,
        "慢慢睁眼"
      ],
      [
        1104,
        "点头打字"
      ],
      [
        1551,
        "戳戳小鲸鱼"
      ]
    ]
  }
];

export const site = 'https://yluna-36.github.io/inner/lab/attempts/';
export const stage = f => site + f.id + '/' + (f.fps === 30 ? '#3d' : '');
export const seconds = (f, n) => Math.max(0, Math.min(n, f.frames-1)) / f.fps;
export const frameAt = (f, time) => Math.max(0, Math.min(f.frames-1, Math.floor(time*f.fps+1e-6)));
export const cueAt = (f, n) => f.cues.findLastIndex(([start])=>n>=start);
export function timecode(f, n) {
  const seconds = Math.floor(n/f.fps);
  return [Math.floor(seconds/60), seconds%60, n%f.fps].map(v=>String(v).padStart(2,'0')).join(':');
}

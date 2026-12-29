// The body position for each stretch. figure.js explains the numbers. O(id, drawing) saves one.

import { side, front, pt, mix, box, wall, bed, mat, line, band, towel, db, de, ar, cu } from './figure.js';
const P = {},
  O = (id, s) => {
    P[id] = s;
  },
  n = Math.round;
// zoom: move focus point to picture centre and scale
const Z = (s, k, fx, fy, cy = 73) =>
  s
    .split(';')
    .map((t) => {
      const [h, ...a] = t.split(' '),
        X = (x) => n((x - fx) * k + 80),
        Y = (y) => n((y - fy) * k + cy),
        c = h[0],
        w = h.slice(1);
      if (c === 'r' && !w) {
        const [x, y] = a[0].split(',').map(Number),
          [W, H] = a[1].split(',').map(Number);
        return `r ${X(x)},${Y(y)} ${n(W * k)},${n(H * k)}`;
      }
      return (
        h.replace(/\d+(\.\d+)?/, (v) => (/[mq]/.test(c) ? v : n(v * k * 10) / 10)) +
        ' ' +
        a
          .map((v) =>
            v.includes(',')
              ? v
                  .split(',')
                  .map(Number)
                  .map((v, i) => (i ? Y(v) : X(v)))
                  .join(',')
              : v,
          )
          .join(' ')
      );
    })
    .join(';');
const stand = (o) => ({ hip: [78, 82], L: { to: [75, 135] }, F: { to: [82, 135] }, ...o });
const chair = (x = 44, w = 38) => box(x, 112, w, 28);
const seat = (o) => ({ hip: [64, 104], L: { to: [93, 134] }, pre: [chair()], ...o });
const fr = (o) => ({
  hip: [80, 82],
  L: { to: [71, 135] },
  R: { to: [89, 135] },
  AL: { to: [62, 96] },
  AR: { to: [98, 96] },
  ...o,
});
const lie = (o) => ({ hip: [78, 109], tor: 180, head: 180, pre: [bed()], ...o });
const quad = (o) => ({ hip: [52, 103], tor: 12, head: 10, L: { to: [27, 131], b: 1, foot: 180 }, pre: [mat()], ...o });
// ---- neck (close-ups)
const bust = (o) => front(fr({ AL: { to: [60, 98] }, AR: { to: [100, 98] }, ...o }), 'bust');
O(
  'neck-turn',
  Z(
    bust({
      head: 90,
      hot: 'neckL',
      post: (J) => [line('f', 6, [J.hd[0] + 7, J.hd[1] + 1], [J.hd[0] + 13, J.hd[1] + 2])],
      arrow: cu([68, 8], [84, 2], [97, 14]),
    }),
    1.7,
    80,
    44,
  ),
);
O(
  'chin-tuck',
  Z(
    side(
      stand({
        A: { to: [80, 97] },
        head: 97,
        hot: 'neckb',
        post: (J) => [line('f', 5, [J.hd[0] + 7, J.hd[1] + 1], [J.hd[0] + 12, J.hd[1] + 2])],
        arrow: ar([108, 29], [92, 29]),
      }),
      'chin',
    ),
    1.7,
    82,
    44,
  ),
);
O(
  'chin-to-chest',
  Z(
    side(
      stand({
        A: { to: [80, 97] },
        head: 48,
        hot: 'neckb',
        post: (J) => [line('f', 5, [J.hd[0] + 4, J.hd[1] + 8], [J.hd[0] + 6, J.hd[1] + 12])],
        arrow: cu([100, 14], [116, 22], [112, 40]),
      }),
      'ctc',
    ),
    1.7,
    84,
    44,
  ),
);
O(
  'nose-to-armpit',
  Z(
    front(
      fr({
        AL: { to: [60, 98] },
        AR: { to: [93, 24], b: -1 },
        head: 58,
        hot: 'neckL',
        post: (J) => [line('f', 5, [J.hd[0] + 6, J.hd[1] + 7], [J.hd[0] + 9, J.hd[1] + 12])],
      }),
      'nta',
    ),
    1.7,
    84,
    46,
  ),
);
O(
  'front-neck',
  Z(
    side(
      stand({
        A: { to: [89, 56] },
        head: 112,
        hot: 'neckf',
        post: (J) => [line('f', 5, [J.hd[0] + 4, J.hd[1] - 8], [J.hd[0] + 7, J.hd[1] - 12])],
        arrow: cu([92, 18], [88, 8], [78, 6]),
      }),
      'fn',
    ),
    1.7,
    80,
    44,
  ),
);
O(
  'shoulder-rolls',
  Z(side(stand({ A: { to: [78, 97] }, hot: 'sho', arrow: cu([90, 42], [84, 30], [68, 44]) }), 'sr'), 1.5, 80, 54),
);
// ---- shoulders, chest, arms
O('cross-body', Z(front(fr({ AR: { a: [186, 180] }, AL: { to: [68, 55], b: -1 }, hot: 'delR' }), 'cb'), 1.35, 80, 56));
O(
  'overhead-triceps',
  Z(
    front(
      fr({
        AR: { to: [84, 38], b: -1, back: 1 },
        AL: { to: [97, 28], b: 1, back: 1 },
        hot: '',
        hotp: ['h6 94,44 97,33'],
      }),
      'ot',
    ),
    1.35,
    80,
    52,
  ),
);
O(
  'towel-behind-back',
  Z(
    front(
      fr({
        AR: { to: [84, 34], b: -1 },
        AL: { to: [78, 74], b: -1 },
        pre: [],
        hot: '',
        post: () => [towel([84, 30], [79, 78])],
        hotp: ['h6 68,53 63,60'],
        arrow: ar([112, 46], [112, 28]),
      }),
      'tbb',
    ),
    1.35,
    80,
    56,
  ),
);

O(
  'doorway-chest',
  side(
    stand({
      hip: [82, 83],
      tor: 84,
      L: { to: [101, 135] },
      F: { to: [66, 133] },
      A: { a: [178, 92] },
      hot: 'chest',
      pre: [box(56, 6, 8, 134)],
      arrow: ar([108, 58], [124, 58]),
    }),
    'dc',
  ).replace(/a7 [^;]+/, 'a7 85,54 64,54 62,30'),
);
O(
  'wall-chest',
  front(
    fr({
      hip: [92, 82],
      L: { to: [83, 135] },
      R: { to: [101, 135] },
      AL: { to: [37, 51], b: -1 },
      AR: { to: [108, 96] },
      pre: [wall(26)],
      hot: 'chest',
      arrow: cu([84, 96], [102, 104], [118, 92]),
    }),
    'wc',
  ),
);
O('hands-behind', side(stand({ A: { to: [50, 86], b: 1 }, hot: 'chest', arrow: ar([46, 82], [40, 70]) }), 'hb'));
O(
  'wall-angels',
  front(
    fr({
      AL: { a: [185, 88] },
      AR: { a: [-5, 92] },
      pre: [box(24, 4, 112, 137)],
      hot: 'delL delR',
      post: () => ['m 34,44 34,22', 'm 126,44 126,22'],
    }),
    'wa',
  ),
);
O(
  'arm-circles',
  front(
    fr({
      AL: { a: [180, 180] },
      AR: { a: [0, 0] },
      hot: 'delL delR',
      post: () => ['q 124,40 142,34 140,62', 'q 36,40 18,34 20,62'],
    }),
    'ac',
  ),
);
O(
  'pendulum',
  side(
    {
      hip: [62, 84],
      tor: 32,
      head: 22,
      L: { to: [52, 135] },
      F: { to: [68, 135] },
      A: { a: [-90, -90] },
      B: { to: [122, 82], b: -1 },
      pre: [box(116, 86, 40, 54)],
      hot: 'sho',
      arrow: cu([76, 124], [90, 134], [106, 122]),
    },
    'pd',
  ),
);
O(
  'towel-pass-over',
  front(
    fr({
      AL: { a: [128, 120] },
      AR: { a: [52, 60] },
      hot: 'chest',
      post: (J) => [towel([J.AL.h[0] - 4, J.AL.h[1]], [J.AR.h[0] + 4, J.AR.h[1]])],
    }),
    'tpo',
  ),
);
O('eagle-arms', Z(front(fr({ AL: { a: [-25, 72] }, AR: { a: [205, 108] }, hot: 'upback' }), 'ea'), 1.35, 80, 50));
O(
  'biceps-wall',
  side(
    stand({
      hip: [92, 82],
      L: { to: [90, 135] },
      F: { to: [97, 135] },
      A: { to: [47, 62], b: 1 },
      pre: [wall(35)],
      hot: '',
      hotp: ['h6 84,57 71,59'],
      arrow: cu([110, 44], [122, 56], [112, 70]),
    }),
    'bw',
  ),
);
O(
  'prayer',
  Z(
    front(
      fr({
        AL: { a: [-118, 22] },
        AR: { a: [-62, 158] },
        hot: '',
        hotp: ['h5 63,71 74,67', 'h5 97,71 86,67'],
        post: () => ['a7 80,66 80,50'],
        arrow: ar([110, 60], [110, 76]),
      }),
      'pr',
    ),
    1.45,
    80,
    56,
  ),
);
O('wrist-circles', 'a16 8,98 78,84;a15 78,84 92,80;o13 102,76;h7 72,88 88,82;q 96,44 134,44 130,82');
O(
  'finger-fan',
  'a16 80,138 80,112;f22 74,92 86,92;f7 68,90 44,70;f7 71,82 58,40;f7 79,80 78,32;f7 87,82 98,38;f7 93,96 122,78;h6 74,96 86,96;m 50,30 40,20;m 106,28 116,18',
);
O(
  'counter-wrist',
  side(
    {
      hip: [62, 83],
      tor: 86,
      head: 88,
      L: { to: [58, 135] },
      F: { to: [66, 135] },
      A: { to: [98, 87], b: -1 },
      pre: [box(84, 95, 60, 45)],
      hot: 'foreb',
      post: (J) => [line('a', 6, [98, 90], [88, 90])],
      arrow: ar([58, 36], [44, 38]),
    },
    'cw',
  ),
);
// ---- upper back
O(
  'upper-back-reach',
  side(
    stand({
      hip: [72, 82],
      sh: [76, 53],
      bend: [60, 66],
      head: 30,
      A: { to: [120, 60], b: -1 },
      hot: '',
      hotp: ['h6 60,66 66,54'],
      arrow: ar([126, 60], [142, 60]),
    }),
    'ubr',
  ),
);
O(
  'counter-lat',
  side(
    {
      hip: [48, 84],
      tor: 4,
      head: -6,
      L: { to: [52, 135] },
      F: { to: [60, 135] },
      A: { to: [124, 84], b: 1 },
      pre: [box(116, 90, 40, 50)],
      hot: 'lat',
    },
    'cl',
  ),
);
O(
  'childs-pose',
  side(
    {
      hip: [48, 115],
      tor: -8,
      head: -14,
      L: { to: [36, 130], b: 1, foot: 180 },
      A: { to: [122, 131], b: 1 },
      pre: [mat()],
      hot: 'lat lowback',
    },
    'cp',
  ).replace(/f12 [^;]+/, 'f12 48,117 72,129 38,131'),
);
O(
  'thread-needle',
  side(
    {
      hip: [48, 103],
      tor: -36,
      head: -22,
      L: { to: [25, 131], b: 1, foot: 180 },
      A: { to: [110, 131], b: -1 },
      B: null,
      pre: [mat()],
      hot: 'upback',
      post: (J) => ['r7 74,121 60,131 44,131'],
    },
    'tn',
  ).replace(/a7 [^;]+/, 'a7 76,120 98,124 118,131'),
);
O(
  'open-book',
  [
    bed(),
    'f12 88,108 114,100 130,112',
    'f12 88,110 112,108 126,113',
    'f19 84,109 60,108',
    'o10 34,106',
    'r6 58,110 44,114 26,113',
    'a7 60,106 58,84 50,64',
    'h6 56,101 70,101',
    'q 98,72 78,48 56,54',
  ].join(';'),
);
O(
  'cat-cow',
  side(
    quad({
      sh: [82, 99],
      bend: [66, 72],
      head: -52,
      A: { to: [84, 131], b: -1 },
      hot: '',
      hotp: ['t0 0,0 0,0 0,0', 'h6 58,86 66,83 74,86'],
      arrow: ar([66, 72], [66, 58]),
    }),
    'cc',
  ).replace('t0 0,0 0,0 0,0;', ''),
);
O(
  'seated-cat-cow',
  side(
    seat({
      hip: [62, 103],
      sh: [70, 74],
      bend: [48, 86],
      head: 28,
      A: { to: [92, 100], b: -1 },
      hot: '',
      hotp: ['h6 48,92 51,81'],
      arrow: ar([38, 86], [26, 84]),
    }),
    'scc',
  ),
);
O(
  'seated-twist',
  front(
    {
      hip: [80, 100],
      L: { a: [0, 0], hide: 1 },
      R: { a: [0, 0], hide: 1 },
      AL: { to: [98, 96], b: -1 },
      AR: { to: [104, 92], b: 1 },
      pre: [box(56, 66, 48, 74), 'f12 75,103 65,112 65,135', 'f12 85,103 95,112 95,135'],
      hot: 'waistL',
      post: (J) => [line('f', 5, [J.hd[0] + 7, J.hd[1]], [J.hd[0] + 13, J.hd[1] + 1])],
      arrow: cu([62, 34], [80, 24], [104, 36]),
    },
    'st',
  ),
);
O(
  'side-bend',
  front(
    fr({
      hip: [84, 82],
      L: { to: [75, 135] },
      R: { to: [93, 135] },
      tor: 108,
      head: 118,
      AR: { a: [122, 150] },
      AL: { to: [62, 92] },
      hot: 'waistR',
      arrow: cu([92, 22], [70, 6], [44, 16]),
    }),
    'sb',
  ),
);
O(
  'chair-back-bend',
  side(
    seat({
      hip: [66, 104],
      tor: 112,
      head: 150,
      A: { to: [38, 58], b: -1 },
      pre: [chair(46, 38), box(40, 78, 6, 62)],
      hot: 'chest',
      arrow: cu([66, 44], [54, 34], [40, 38]),
    }),
    'cbb',
  ),
);
O(
  'torso-twists',
  front(
    fr({
      AL: { to: [98, 72], b: -1 },
      AR: { to: [116, 72], b: 1 },
      hot: 'waistL waistR',
      arrow: cu([54, 92], [80, 106], [112, 92]),
    }),
    'tt',
  ),
);
// ---- low back
O(
  'standing-back-bend',
  side(
    stand({
      hip: [84, 82],
      tor: 112,
      head: 122,
      A: { to: [77, 79], b: 1 },
      hot: 'hipf',
      arrow: cu([92, 34], [82, 16], [62, 18]),
    }),
    'sbb',
  ),
);
O(
  'press-up-back',
  side(
    {
      hip: [70, 127],
      tor: 38,
      head: 62,
      L: { to: [17, 130], b: 1, foot: 180 },
      A: { to: [104, 131], b: -1 },
      pre: [mat()],
      hot: 'abs',
      arrow: ar([124, 112], [124, 92]),
    },
    'pub',
  ),
);
O(
  'sphinx',
  side(
    {
      hip: [66, 127],
      tor: 26,
      head: 52,
      L: { to: [13, 130], b: 1, foot: 180 },
      A: { a: [-88, 0] },
      pre: [mat()],
      hot: 'abs',
    },
    'sph',
  ).replace(/a7 [^;]+/, 'a7 94,113 93,131 116,131'),
);
O(
  'knee-to-chest',
  side(
    lie({
      hip: [74, 109],
      F: { to: [127, 112] },
      L: { to: [92, 82], b: 1, foot: 20 },
      A: { to: [78, 86], b: 1 },
      hot: 'butt',
      arrow: ar([106, 70], [90, 64]),
    }),
    'ktc',
  ),
);
O(
  'knees-to-chest',
  side(
    lie({
      hip: [80, 107],
      L: { a: [128, 28], foot: 40 },
      A: { to: [70, 86], b: 1 },
      hot: 'lowback',
      arrow: ar([98, 62], [82, 58]),
    }),
    'kstc',
  ),
);
O(
  'knee-rocks',
  front(
    {
      hip: [80, 80],
      tor: 90,
      head: 90,
      L: { a: [0, 0], hide: 1 },
      R: { a: [0, 0], hide: 1 },
      AL: { a: [190, 190] },
      AR: { a: [-10, -10] },
      pre: [box(8, 2, 144, 138), 'r10 84,84 110,99 98,122', 'f12 76,84 100,94 88,117'],
      hot: 'waistL',
      arrow: cu([112, 124], [126, 120], [128, 104]),
    },
    'kr',
  ),
);
O(
  'lying-twist',
  front(
    {
      hip: [76, 78],
      L: { a: [0, 0], hide: 1 },
      R: { a: [-88, -88] },
      AL: { a: [180, 180] },
      AR: { to: [104, 74], b: 1 },
      pre: [box(8, 2, 144, 138)],
      hot: '',
      post: () => ['f12 69,79 98,83 96,109'],
      hotp: ['h6 71,86 88,88'],
      arrow: ar([116, 84], [130, 92]),
    },
    'ltw',
  ),
);
O(
  'pelvic-tilt',
  side(
    lie({
      hip: [74, 109],
      L: { to: [112, 112], b: 1 },
      A: { to: [84, 112], b: -1 },
      hot: 'lowback abs',
      arrow: ar([62, 84], [62, 98]),
    }),
    'pt',
  ),
);
O(
  'chair-fold',
  side(
    seat({
      hip: [60, 104],
      sh: [88, 92],
      bend: [70, 84],
      head: -38,
      A: { to: [96, 132], b: -1 },
      hot: '',
      hotp: ['h6 60,92 70,87'],
    }),
    'cf',
  ),
);
O(
  'toe-touch',
  side(
    {
      hip: [68, 82],
      sh: [88, 102],
      bend: [86, 78],
      head: -62,
      L: { to: [66, 135] },
      F: { to: [73, 135] },
      A: { to: [90, 136], b: -1 },
      hot: 'ham',
    },
    'tch',
  ),
);
O(
  'happy-baby',
  side(lie({ hip: [82, 108], L: { a: [142, 82], foot: 0 }, A: { to: [64, 64], b: 1 }, hot: 'ham' }), 'hby').replace(
    /a7 [^;]+/,
    'a7 51,108 52,84 64,64',
  ),
);
O(
  'seated-figure-4',
  front(
    {
      hip: [80, 100],
      tor: 90,
      head: 90,
      L: { a: [0, 0], hide: 1 },
      R: { a: [0, 0], hide: 1 },
      AL: { to: [62, 100] },
      AR: { to: [106, 98] },
      pre: [box(56, 108, 48, 32), 'f12 74,103 64,112 64,135'],
      hot: '',
      post: () => ['f12 86,103 108,108 66,107'],
      hotp: ['h6 88,99 102,102'],
      arrow: ar([122, 96], [122, 112]),
    },
    'sf4',
  ),
);
O(
  'lying-figure-4',
  side(
    lie({
      hip: [80, 109],
      L: { a: [108, 10], foot: 90 },
      A: { to: [66, 90], b: 1 },
      hot: 'butt',
      post: (J) => ['r10 80,106 96,88 76,84'],
    }),
    'lf4',
  ).replace(/a7 [^;]+/, 'a7 49,107 58,94 70,92'),
);
O(
  'knee-to-shoulder',
  front(
    {
      hip: [80, 78],
      L: { a: [-92, -92] },
      R: { a: [0, 0], hide: 1 },
      AL: { to: [70, 56], b: -1 },
      AR: { to: [82, 68], b: 1 },
      pre: [box(8, 2, 144, 138)],
      hot: '',
      under: null,
      post: () => ['r12 87,80 76,58 98,72', 'a7 69,50 58,64 73,60', 'a7 91,50 104,62 88,64'],
      hotp: ['h6 88,87 94,80'],
      arrow: ar([112, 58], [98, 48]),
    },
    'kts',
  ),
);
O(
  'pigeon',
  side(
    {
      hip: [66, 122],
      tor: 62,
      head: 66,
      F: { to: [14, 131], b: 1, foot: 180 },
      L: { a: [-14, 190], foot: null },
      A: { to: [100, 130], b: -1 },
      pre: [mat()],
      hot: 'butt',
    },
    'pg',
  ),
);
O(
  'bed-pigeon',
  side(
    {
      hip: [62, 88],
      tor: 48,
      head: 44,
      F: { to: [52, 135] },
      A: { to: [106, 92], b: -1 },
      pre: [box(72, 98, 80, 42)],
      hot: 'butt',
      post: () => [],
    },
    'bp',
  ).replace(/^(r [^;]+);/, '$1;f12 62,88 88,92 68,93;'),
);
O(
  'kneeling-hip-flexor',
  side(
    {
      hip: [72, 104],
      tor: 88,
      head: 90,
      L: { to: [45, 131], b: 1, foot: 180 },
      F: { to: [98, 131] },
      A: { to: [92, 100], b: -1 },
      pre: [mat()],
      hot: 'hipf',
      arrow: ar([106, 74], [120, 74]),
    },
    'khf',
  )
    .replace(/f12 [^;]+/, 'f12 72,104 60,128 34,131')
    .replace(/f6 [^;]+;/, ''),
);
O(
  'worlds-greatest',
  side(
    {
      hip: [56, 104],
      tor: 14,
      head: 30,
      F: { to: [8, 134], b: 1, foot: 200 },
      L: { to: [88, 134], b: 1 },
      A: { a: [92, 88] },
      B: { to: [92, 134], b: -1 },
      hot: 'hipf',
      arrow: cu([112, 84], [112, 62], [96, 52]),
    },
    'wg',
  ),
);
O(
  'couch',
  side(
    {
      hip: [60, 107],
      tor: 86,
      head: 88,
      L: { a: [0, 0], foot: null },
      F: { to: [88, 131] },
      A: { to: [82, 108], b: -1 },
      pre: [wall(20), mat(28, 118)],
      hot: 'quad',
    },
    'co',
  )
    .replace(/f12 [^;]+/, 'f12 60,107 41,128 36,101')
    .replace(/h6 [^;]+/, 'h6 59,115 47,128'),
);
O(
  'bed-edge-hip',
  side(
    {
      hip: [88, 83],
      tor: 180,
      head: 180,
      L: { a: [-38, -84] },
      F: { a: [132, 30], foot: 40 },
      A: { to: [76, 64], b: 1 },
      pre: [box(4, 93, 84, 47)],
      hot: 'hipf',
    },
    'beh',
  ),
);
O(
  'butterfly',
  front(
    {
      hip: [80, 104],
      L: { a: [0, 0], hide: 1 },
      R: { a: [0, 0], hide: 1 },
      AL: { to: [74, 116], b: -1 },
      AR: { to: [86, 116], b: 1 },
      pre: [bed(), 'f12 74,108 46,106 76,115', 'f12 86,108 114,106 84,115'],
      hot: '',
      hotp: ['h6 68,109 52,108', 'h6 92,109 108,108'],
    },
    'bf',
  ),
);
O(
  'frog',
  front(
    {
      hip: [80, 88],
      tor: 90,
      head: 90,
      L: { a: [180, -90] },
      R: { a: [0, -90] },
      AL: { to: [66, 22], b: 1 },
      AR: { to: [94, 22], b: -1 },
      pre: [box(14, 2, 132, 138)],
      hot: 'innerL innerR',
      neck: false,
    },
    'fg',
  ),
);
O(
  'side-lunge-stretch',
  front(
    fr({
      hip: [64, 98],
      tor: 84,
      L: { to: [47, 135] },
      R: { to: [112, 135] },
      AL: { to: [58, 96] },
      AR: { to: [72, 96], b: 1 },
      hot: 'innerR',
    }),
    'sl',
  ),
);
O(
  'straddle',
  front(
    {
      hip: [80, 104],
      L: { a: [0, 0], hide: 1 },
      R: { a: [0, 0], hide: 1 },
      AL: { to: [70, 120], b: -1 },
      AR: { to: [90, 120], b: 1 },
      pre: [bed(), 'f12 74,109 46,111 20,113', 'f12 86,109 114,111 140,113', 'f6 19,113 17,103', 'f6 141,113 143,103'],
      hot: '',
      hotp: ['h6 66,106 46,107', 'h6 94,106 114,107'],
    },
    'sd',
  ),
);
O(
  'wide-leg-fold',
  front(
    {
      hip: [80, 86],
      tor: -90,
      head: -90,
      sw: 9,
      len: 24,
      hl: 17,
      L: { to: [54, 135] },
      R: { to: [106, 135] },
      AL: { to: [66, 136], b: 1 },
      AR: { to: [94, 136], b: -1 },
      hot: 'innerL innerR',
      neck: false,
    },
    'wlf',
  ),
);
O(
  'adductor-rock',
  front(
    {
      hip: [70, 88],
      tor: 82,
      head: 84,
      L: { a: [0, 0], hide: 1 },
      R: { to: [122, 106] },
      AL: { to: [62, 16], b: 1 },
      AR: { to: [86, 16], b: -1 },
      pre: [box(14, 2, 132, 138), 'f12 63,90 62,118', 'f6 62,122 62,128'],
      hot: 'innerR',
      neck: false,
      arrow: ar([40, 64], [40, 84]),
    },
    'adr',
  ),
);
O(
  'deep-squat',
  side(
    {
      hip: [62, 117],
      tor: 66,
      head: 70,
      L: { to: [74, 135] },
      F: { to: [80, 135] },
      A: { to: [116, 88], b: -1 },
      pre: [box(118, 84, 34, 56)],
      hot: 'hipf',
    },
    'ds',
  ),
);
O(
  'ninety-ninety',
  [
    mat(),
    'r10 72,124 48,128 30,112',
    'f12 74,124 102,128 88,131',
    'f19 74,120 82,96',
    'o10 90,72',
    'a7 82,97 100,110 112,130',
    'h6 66,124 66,114',
  ].join(';'),
);
O(
  'hip-circles',
  front(
    fr({
      hip: [84, 82],
      tor: 96,
      AL: { to: [74, 79] },
      AR: { to: [96, 80] },
      hot: 'outL outR',
      arrow: cu([52, 84], [80, 112], [116, 84]),
    }),
    'hc',
  ),
);
O(
  'standing-it-band',
  front(
    fr({
      hip: [70, 83],
      tor: 68,
      head: 82,
      L: { to: [88, 135], b: 1 },
      R: { to: [74, 135] },
      AL: { to: [43, 60], b: -1 },
      AR: { to: [88, 86] },
      pre: [wall(32)],
      hot: 'outL',
      arrow: ar([64, 104], [48, 104]),
    }),
    'itb',
  ),
);
O(
  'lying-it-band',
  front(
    {
      hip: [72, 78],
      L: { a: [0, 0], hide: 1 },
      R: { a: [-88, -88] },
      AL: { a: [182, 182] },
      AR: { to: [104, 62], b: 1 },
      pre: [box(8, 2, 144, 138)],
      hot: '',
      post: () => ['f12 65,79 92,77 118,70', towel([119, 69], [104, 60])],
      hotp: ['h6 72,85 94,83'],
      arrow: ar([124, 82], [138, 74]),
    },
    'lit',
  ),
);
O(
  'knee-hug',
  side(stand({ F: { to: [78, 135] }, L: { to: [92, 84], b: 1 }, A: { to: [98, 72], b: -1 }, hot: 'butt' }), 'kh'),
);
O(
  'leg-swings',
  side(
    stand({
      F: { to: [78, 135] },
      L: { to: [120, 112] },
      B: { to: [102, 60] },
      pre: [],
      hot: 'ham',
      arrow: cu([104, 138], [80, 150], [50, 130]),
    }),
    'ls',
  ).replace(/q [^;]+/, 'q 128,96 138,110 126,126'),
);
O(
  'side-leg-swings',
  front(
    fr({
      R: { to: [124, 118] },
      AL: { a: [135, 95], back: 1 },
      AR: { a: [45, 85], back: 1 },
      hot: 'innerR',
      arrow: cu([136, 112], [130, 130], [108, 136]),
    }),
    'sls',
  ),
);
// ---- quads
O(
  'standing-quad',
  side(
    stand({
      F: { to: [79, 135] },
      L: { a: [-94, 128], foot: 60 },
      A: { to: [62, 86], b: -1 },
      B: { to: [120, 56] },
      pre: [wall(122)],
      hot: 'quad',
    }),
    'sq',
  ).replace(/a7 [^;]+/, 'a7 78,51 62,68 57,88'),
);
O(
  'side-lying-quad',
  [
    bed(),
    'r10 84,111 112,112 138,113',
    'f19 80,108 56,107',
    'r6 54,112 40,115 22,114',
    'o10 30,104',
    'f12 84,107 110,106 90,90',
    'f6 90,89 84,82',
    'a7 56,105 72,94 88,90',
    'h6 90,111 106,110',
  ].join(';'),
);
O(
  'towel-quad',
  [
    bed(),
    'r10 78,112 108,113 132,113',
    'f12 78,111 106,111 100,86',
    'f6 100,85 92,82',
    'f19 74,109 50,109',
    'o10 26,107',
    'g4 94,84 62,92',
    'a7 48,107 52,92 64,92',
    'h6 84,116 102,116',
  ].join(';'),
);
// ---- hamstrings
O(
  'chair-hamstring',
  side(
    seat({
      hip: [58, 104],
      tor: 58,
      head: 62,
      L: { to: [107, 131], foot: 75 },
      F: { to: [84, 134] },
      pre: [chair(38, 38)],
      A: { to: [92, 108], b: -1 },
      hot: 'ham',
    }),
    'ch',
  ),
);
O(
  'seated-toe-reach',
  side(
    {
      hip: [46, 109],
      tor: 42,
      head: 36,
      L: { to: [99, 112], foot: 78 },
      A: { to: [100, 100], b: 1 },
      pre: [bed()],
      hot: 'ham',
    },
    'str',
  ).replace(/a7 [^;]+/, 'a7 69,88 84,98 104,98'),
);
O(
  'one-leg-reach',
  side(
    {
      hip: [46, 109],
      tor: 48,
      head: 42,
      F: { to: [99, 112], foot: 78 },
      A: { to: [98, 100], b: 1 },
      L: null,
      pre: [bed()],
      hot: 'hamF',
      post: () => ['f12 46,111 72,108 62,115'],
    },
    'olr',
  )
    .replace(/a7 [^;]+/, 'a7 67,86 82,98 102,99')
    .replace('r10', 'f12')
    .replace('f12 46,111 72,108 62,115', 'r10 46,112 70,106 60,115'),
);
O(
  'knee-straighten',
  side(
    lie({
      hip: [76, 109],
      F: { to: [112, 112] },
      L: { a: [92, 62], foot: 20 },
      A: { to: [70, 86], b: 1 },
      hot: 'ham',
      arrow: cu([112, 84], [116, 66], [104, 56]),
    }),
    'ks',
  ).replace(/a7 [^;]+/, 'a7 47,107 58,92 72,90'),
);
O(
  'toe-scoops',
  side(
    {
      hip: [60, 88],
      tor: 34,
      head: 28,
      F: { to: [54, 135] },
      L: { to: [102, 129], foot: 62 },
      A: { to: [104, 112], b: -1 },
      hot: 'ham',
      arrow: cu([92, 134], [122, 134], [128, 108]),
    },
    'ts',
  ),
);
O(
  'down-dog',
  side(
    {
      hip: [76, 72],
      tor: -46,
      head: -60,
      L: { to: [44, 132], b: 1, foot: 0 },
      A: { to: [130, 134], b: 1 },
      pre: [mat()],
      hot: 'ham calf',
    },
    'dd',
  ).replace(/f12 [^;]+/, 'f12 76,72 61,99 47,130'),
);
O(
  'legs-up-wall',
  side(
    {
      hip: [116, 125],
      tor: 180,
      head: 180,
      L: { to: [124, 72], foot: 180, b: 1 },
      A: { to: [104, 130], b: -1 },
      pre: [mat(8, 126), wall(134)],
      hot: 'ham calf',
    },
    'luw',
  ).replace(/a7 [^;]+/, 'a7 85,127 72,131 54,131'),
);
// ---- calves and feet
O(
  'bent-knee-calf',
  side(
    {
      hip: [80, 90],
      tor: 74,
      head: 76,
      F: { to: [104, 135] },
      L: { to: [68, 135], b: 1 },
      A: { to: [135, 60], b: -1 },
      pre: [wall(138)],
      hot: 'calf',
      arrow: ar([52, 88], [52, 104]),
    },
    'bkc',
  ),
);
O(
  'step-heel-drop',
  side(
    stand({
      hip: [80, 66],
      F: { to: [90, 108], b: 1 },
      L: { to: [74, 119], foot: 28 },
      A: { to: [121, 48], b: -1 },
      pre: [wall(124), box(82, 122, 42, 18)],
      hot: 'calf',
      arrow: ar([60, 112], [60, 130]),
    }),
    'shd',
  ),
);
O(
  'toes-up-wall',
  side(
    {
      hip: [98, 82],
      tor: 88,
      head: 90,
      F: { to: [92, 135] },
      L: { to: [118, 132], foot: 62 },
      A: { to: [131, 60], b: -1 },
      pre: [wall(134)],
      hot: 'calf',
    },
    'tuw',
  ),
);
O(
  'ankle-rock',
  side(
    {
      hip: [74, 98],
      tor: 76,
      head: 78,
      L: { to: [104, 135] },
      F: { to: [50, 133], b: 1 },
      A: { to: [127, 72], b: -1 },
      pre: [wall(130)],
      hot: 'shin',
      arrow: ar([116, 96], [130, 96]),
    },
    'ar',
  ),
);
O(
  'standing-shin',
  side(
    stand({
      hip: [80, 84],
      F: { to: [84, 135] },
      L: { to: [54, 130], b: 1, foot: 0 },
      A: { to: [121, 56], b: -1 },
      pre: [wall(124)],
      hot: 'shin',
    }),
    'ss',
  ).replace(/f6 [^;]+/, 'f6 54,131 48,138'),
);
O(
  'sit-on-heels',
  side(
    {
      hip: [62, 114],
      tor: 88,
      head: 90,
      L: { to: [52, 131], b: 1, foot: 180 },
      A: { to: [84, 112], b: -1 },
      pre: [mat()],
      hot: '',
    },
    'soh',
  )
    .replace(/f12 [^;]+/, 'f12 62,116 90,126 58,131')
    .replace(/f6 [^;]+/, 'f6 58,133 48,133') + ';h6 84,133 62,134',
);
O(
  'toe-pull',
  side(
    seat({
      hip: [58, 104],
      tor: 72,
      head: 58,
      F: { to: [88, 134] },
      L: null,
      pre: [chair(38, 38)],
      A: { to: [100, 96], b: -1 },
      hot: '',
      post: () => ['f12 60,104 86,102 90,98', 'f6 90,98 100,90'],
      hotp: ['h5 95,99 103,93'],
    }),
    'tp',
  ),
);
for (const k of ['knee-rocks', 'lying-twist', 'knee-to-shoulder', 'lying-it-band', 'frog', 'adductor-rock'])
  P[k] += /frog|adductor/.test(k) ? ';v 18,136' : ';v 88,134';
O(
  'sleeper',
  [
    'r 8,2 144,138',
    'f12 84,102 106,84 128,104',
    'f6 129,104 134,94',
    'f19 80,102 54,102',
    'o10 28,100',
    'a7 50,96 50,62 78,58',
    'r6 52,97 80,84 74,62',
    'h6 46,104 46,92',
    'q 58,42 80,34 96,52',
    'v 18,134',
  ].join(';'),
);
export default P;

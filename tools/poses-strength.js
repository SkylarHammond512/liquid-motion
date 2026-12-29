// The body position for each strength move. figure.js explains the numbers. O(id, drawing) saves one.

import { side, front, pt, mix, box, wall, bed, mat, line, band, towel, db, de, ar, cu } from './figure.js';
const P = {},
  O = (id, s) => {
    P[id] = s;
  };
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
const hang = (J) => [db([J.A.h[0], J.A.h[1] + 2])];
const up = (x, y = 80, l = 18) => ar([x, y + l / 2], [x, y - l / 2]),
  dn = (x, y = 80, l = 18) => ar([x, y - l / 2], [x, y + l / 2]);
const squat = (o) => ({ hip: [60, 102], tor: 62, head: 70, L: { to: [78, 135] }, F: { to: [84, 135] }, ...o });
const hinge = (o) => ({ hip: [60, 88], tor: 28, head: 26, L: { to: [70, 135] }, F: { to: [76, 135] }, ...o });
// ---- legs
O(
  'goblet-squat',
  side(
    squat({
      A: { to: [92, 78], b: -1 },
      post: (J) => [db([J.A.h[0] + 3, J.A.h[1] - 3], 90)],
      hot: 'quad',
      arrow: up(122),
    }),
    'gs',
  ),
);
O('dumbbell-squat', side(squat({ A: { a: [-90, -90] }, post: hang, hot: 'quad', arrow: up(122) }), 'ds'));
O(
  'front-squat',
  side(
    squat({
      tor: 72,
      A: { a: [-12, 140] },
      post: (J) => [db([J.sh[0] + 4, J.sh[1] - 7], 0)],
      hot: 'quad',
      arrow: up(122),
    }),
    'fs',
  ),
);
O(
  'sumo-squat',
  front(
    {
      hip: [80, 98],
      L: { to: [50, 135] },
      R: { to: [110, 135] },
      AL: { to: [76, 108], b: -1 },
      AR: { to: [84, 108], b: 1 },
      post: () => [db([80, 113], 90)],
      hot: 'innerL innerR',
      arrow: up(134),
    },
    'ss',
  ),
);
const lunge = (o) => ({
  hip: [74, 99],
  L: { to: [98, 135] },
  F: { to: [42, 133], b: 1, foot: -20 },
  A: { a: [-90, -90] },
  post: hang,
  hot: 'quad butt',
  ...o,
});
O('split-squat', side(lunge({ arrow: up(126) }), 'sps'));
O(
  'bulgarian-split-squat',
  side(
    lunge({
      hip: [78, 96],
      L: { to: [96, 135] },
      F: { to: [39, 106], b: 1, foot: 180 },
      pre: [box(4, 110, 42, 30)],
      arrow: up(126),
    }),
    'bss',
  ),
);
O('forward-lunge', side(lunge({ arrow: ar([116, 112], [134, 112]) }), 'fl'));
O('reverse-lunge', side(lunge({ hot: 'butt quad', arrow: ar([34, 108], [16, 108]) }), 'rl'));
O(
  'walking-lunge',
  side(
    lunge({
      hip: [66, 99],
      L: { to: [90, 135] },
      F: { to: [34, 133], b: 1, foot: -20 },
      post: (J) => [...hang(J), ar([108, 70], [126, 70]), ar([128, 70], [146, 70])],
    }),
    'wl',
  ),
);
O(
  'side-lunge',
  front(
    {
      hip: [62, 101],
      tor: 82,
      L: { to: [46, 135] },
      R: { to: [110, 135] },
      AL: { to: [62, 82], b: -1 },
      AR: { to: [70, 82], b: 1 },
      post: () => [db([66, 80], 90)],
      hot: 'innerR buttc',
      arrow: ar([30, 108], [14, 108]),
    },
    'sl',
  ),
);
O(
  'curtsy-lunge',
  front(
    {
      hip: [80, 96],
      L: { to: [70, 135] },
      R: { to: [50, 133], c: 'r', b: 1 },
      AL: { to: [60, 108] },
      AR: { to: [100, 108] },
      post: (J) => [de(J.AL.h), de(J.AR.h)],
      hot: 'outL',
      arrow: cu([112, 124], [96, 140], [74, 134]),
    },
    'cl',
  ).replace(/q [^;]+/, 'm 118,122 102,122'),
);
O(
  'side-step-up',
  front(
    {
      hip: [84, 72],
      L: { to: [72, 121] },
      R: { to: [96, 125] },
      AL: { to: [64, 86] },
      AR: { to: [106, 86] },
      pre: [box(46, 127, 42, 13)],
      post: (J) => [de(J.AL.h), de(J.AR.h)],
      hot: 'outL',
      arrow: dn(118, 120),
    },
    'ssu',
  ),
);
O(
  'deadlift',
  side(
    {
      hip: [56, 98],
      tor: 40,
      head: 38,
      L: { to: [74, 135] },
      F: { to: [79, 135] },
      A: { a: [-86, -90] },
      post: (J) => [db([J.A.h[0], J.A.h[1] + 1])],
      hot: 'butt ham',
      arrow: up(122, 92),
    },
    'dl',
  ),
);
O(
  'single-leg-rdl',
  side(
    {
      hip: [72, 84],
      tor: 14,
      head: 12,
      F: { to: [76, 135] },
      L: { a: [176, 178], foot: -100 },
      A: { a: [-90, -90] },
      post: hang,
      hot: 'hamF butt',
      arrow: up(130, 96),
    },
    'slr',
  ),
);
O(
  'kickstand-rdl',
  side(
    hinge({
      L: { to: [72, 135] },
      F: { to: [50, 132], b: 1, foot: -20 },
      A: { a: [-90, -90] },
      post: hang,
      hot: 'ham butt',
      arrow: up(122, 92),
    }),
    'ksr',
  ),
);
O(
  'hip-thrust',
  side(
    {
      hip: [74, 104],
      tor: 176,
      head: 150,
      L: { to: [106, 135], b: 1 },
      A: { to: [72, 92], b: 1 },
      pre: [box(18, 112, 34, 28)],
      post: () => [de([76, 90])],
      hot: 'butt',
      arrow: up(94, 76),
    },
    'ht',
  ).replace(/f19 [^;]+/, 'f19 70,104 50,102'),
);
O(
  'glute-bridge',
  side(
    {
      hip: [82, 92],
      tor: 206,
      head: 186,
      L: { to: [112, 112], b: 1 },
      A: { to: [80, 81], b: 1 },
      pre: [bed()],
      post: () => [de([84, 79])],
      hot: 'butt',
      arrow: up(120, 78),
    },
    'gb',
  ).replace(/a7 [^;]+/, 'a7 56,106 70,96 80,83'),
);
O(
  'calf-raise',
  side(
    stand({
      hip: [78, 74],
      L: { to: [75, 127], foot: -50 },
      F: { to: [82, 127], foot: -50 },
      A: { a: [-90, -90] },
      post: hang,
      hot: 'calf',
      arrow: up(112, 108),
    }),
    'cr',
  ),
);
O(
  'single-leg-calf-raise',
  side(
    {
      hip: [82, 62],
      L: { to: [80, 115], foot: -35 },
      F: { to: [62, 104], b: 1 },
      A: { a: [-92, -92] },
      B: { to: [122, 44], b: -1 },
      pre: [box(80, 122, 42, 18), wall(124)],
      post: hang,
      hot: 'calf',
      arrow: up(54, 112),
    },
    'slcr',
  ).replace(/r10 [^;]+/, 'r10 82,62 88,88 66,96'),
);
O(
  'seated-calf-raise',
  side(
    seat({
      L: { to: [90, 128], foot: -48 },
      A: { to: [86, 94], b: -1 },
      post: () => [db([88, 96])],
      hot: 'calf',
      arrow: up(112, 116),
    }),
    'scr',
  ),
);
O(
  'wall-sit',
  side(
    {
      hip: [56, 106],
      tor: 90,
      head: 90,
      L: { to: [84, 135] },
      A: { to: [76, 96], b: -1 },
      pre: [wall(37)],
      post: () => [db([78, 95])],
      hot: 'quad',
    },
    'ws',
  ),
);
O(
  'dumbbell-swing',
  side(
    stand({
      A: { a: [2, 2] },
      post: (J) => [db([J.A.h[0] + 6, J.A.h[1]])],
      hot: 'butt ham',
      arrow: cu([112, 100], [134, 88], [136, 66]),
    }),
    'sw',
  ),
);
// ---- chest (lying, seen from the side)
const bench = box(30, 112, 68, 8),
  blegs = [box(38, 120, 5, 20), box(86, 120, 5, 20)];
const onBench = (o) => ({ hip: [82, 103], tor: 180, head: 180, L: { a: [-14, -78] }, pre: [bench, ...blegs], ...o });
O(
  'bench-press',
  side(
    onBench({ A: { a: [90, 90] }, post: (J) => [de([J.A.h[0], J.A.h[1] - 2])], hot: 'chest', arrow: up(76, 66) }),
    'bp',
  ),
);
O(
  'incline-press',
  side(
    {
      hip: [74, 104],
      tor: 130,
      head: 130,
      L: { to: [106, 135] },
      A: { a: [90, 90] },
      pre: ['l3 40,72 74,114', 'r 62,114 30,6', 'r 66,120 5,20', 'r 84,120 5,20'],
      post: (J) => [de([J.A.h[0], J.A.h[1] - 2])],
      hot: 'chest',
      arrow: up(78, 46),
    },
    'ip',
  ).replace(/l3 [^;]+/, 'l7 36,72 68,112'),
);
O(
  'floor-press',
  side(
    {
      hip: [82, 126],
      tor: 180,
      head: 180,
      L: { to: [116, 130], b: 1 },
      A: { a: [90, 90] },
      pre: [mat()],
      post: (J) => [de([J.A.h[0], J.A.h[1] - 2])],
      hot: 'chest',
      arrow: up(76, 88),
    },
    'fp',
  ),
);
O(
  'chest-fly',
  front(
    {
      hip: [80, 84],
      L: { to: [66, 132] },
      R: { to: [94, 132] },
      AL: { a: [176, 166] },
      AR: { a: [4, 14] },
      pre: [box(66, 8, 28, 92)],
      post: (J) => [db(J.AL.h, 75), db(J.AR.h, -75)],
      hot: 'chest',
      post2: 0,
      arrow: cu([22, 30], [36, 12], [56, 14]),
    },
    'cf',
  ) + ';q 138,30 124,12 104,14',
);
O(
  'pullover',
  side(
    lie({
      hip: [92, 109],
      L: { to: [126, 112], b: 1 },
      A: { a: [140, 176] },
      post: (J) => [db([J.A.h[0] - 3, J.A.h[1]], 80)],
      hot: 'lat',
      arrow: cu([24, 66], [36, 50], [58, 50]),
    }),
    'po',
  ),
);
O(
  'renegade-row',
  side(
    {
      hip: [62, 103],
      tor: 16,
      head: 14,
      L: { to: [14, 127], b: 1, foot: -70 },
      A: { a: [170, -80] },
      B: { to: [94, 132], b: -1 },
      pre: [mat()],
      post: (J) => [db([J.A.h[0], J.A.h[1] + 1]), db([94, 131])],
      hot: 'abs lat',
      arrow: up(112, 112),
    },
    'rr',
  ),
);
// ---- shoulders (seen from the front)
O(
  'shoulder-press',
  front(
    fr({
      AL: { to: [64, 8], b: 1 },
      AR: { to: [96, 8], b: -1 },
      post: (J) => [db([64, 9]), db([96, 9])],
      hot: 'delL delR',
      arrow: up(124, 34),
    }),
    'sp',
  )
    .replace(/a7 69,51 [^;]+/, 'a7 69,51 60,30 64,9')
    .replace(/a7 91,51 [^;]+/, 'a7 91,51 100,30 96,9'),
);
O(
  'arnold-press',
  front(
    fr({
      AL: { a: [-100, 70] },
      AR: { a: [-80, 110] },
      post: (J) => [db([J.AL.h[0], J.AL.h[1]]), db([J.AR.h[0], J.AR.h[1]])],
      hot: 'delL delR',
      arrow: cu([112, 50], [128, 38], [116, 18]),
    }),
    'ap',
  ),
);
O(
  'push-press',
  front(
    {
      hip: [80, 90],
      L: { to: [66, 135] },
      R: { to: [94, 135] },
      AL: { a: [-128, 82] },
      AR: { a: [-52, 98] },
      post: (J) => [db(J.AL.h), db(J.AR.h)],
      hot: 'delL delR quadL quadR',
      arrow: up(126, 50, 30),
    },
    'pp',
  ),
);
O(
  'lateral-raise',
  front(
    fr({
      AL: { a: [184, 178] },
      AR: { a: [-4, 2] },
      post: (J) => [de(J.AL.h), de(J.AR.h), 'q 24,92 14,80 16,64', 'q 136,92 146,80 144,64'],
      hot: 'delL delR',
    }),
    'lr',
  ),
);
O(
  'front-raise',
  side(
    stand({
      A: { a: [-3, 2] },
      post: (J) => [de([J.A.h[0] + 2, J.A.h[1]])],
      hot: 'sho',
      arrow: cu([108, 96], [126, 88], [130, 66]),
    }),
    'fr',
  ),
);
O(
  'rear-delt-fly',
  front(
    {
      hip: [80, 84],
      tor: 90,
      head: 90,
      len: 18,
      hl: 16,
      L: { to: [70, 135] },
      R: { to: [90, 135] },
      AL: { a: [172, 186] },
      AR: { a: [8, -6] },
      neck: false,
      post: (J) => [de(J.AL.h), de(J.AR.h), 'q 24,98 14,88 18,76', 'q 136,98 146,88 142,76'],
      hot: 'delL delR upback',
    },
    'rdf',
  ),
);
O(
  'upright-row',
  front(
    fr({
      AL: { a: [172, -28] },
      AR: { a: [8, 208] },
      post: (J) => [db(J.AL.h), db(J.AR.h)],
      hot: 'delL delR',
      arrow: up(124, 64),
    }),
    'ur',
  ),
);
O(
  'shrug',
  front(
    fr({
      AL: { to: [62, 97] },
      AR: { to: [98, 97] },
      post: (J) => [de(J.AL.h), de(J.AR.h), up(48, 42), up(112, 42)],
      hot: 'trapL trapR',
    }),
    'sh',
  ),
);
O(
  'thruster',
  side(
    squat({ A: { a: [88, 92] }, post: (J) => [de([J.A.h[0], J.A.h[1]])], hot: 'quad butt', arrow: up(122, 70, 34) }),
    'th',
  ),
);
O(
  'clean-press',
  side(
    hinge({
      A: { a: [-88, -90] },
      post: (J) => [de([J.A.h[0], J.A.h[1] + 2])],
      hot: 'butt sho',
      arrow: up(124, 66, 44),
    }),
    'cp',
  ),
);
// ---- back
O(
  'bent-over-row',
  side(
    hinge({ A: { a: [196, -84] }, post: (J) => [db([J.A.h[0], J.A.h[1] + 1])], hot: 'lat upback', arrow: up(114, 92) }),
    'bor',
  ),
);
O(
  'chest-supported-row',
  side(
    {
      hip: [56, 96],
      tor: 36,
      head: 34,
      L: { to: [36, 133], b: 1, foot: 0 },
      A: { a: [200, -86] },
      pre: ['l7 58,108 100,76', 'r 82,92 5,48'],
      post: (J) => [db([J.A.h[0], J.A.h[1] + 1])],
      hot: 'upback',
      arrow: up(116, 104),
    },
    'csr',
  ),
);
// ---- arms
O(
  'hammer-curl',
  side(
    stand({
      A: { a: [-92, 40] },
      post: (J) => [db([J.A.h[0] + 1, J.A.h[1] - 1], 50 + 90)],
      hot: 'bi',
      arrow: cu([106, 88], [118, 74], [112, 54]),
    }),
    'hc',
  ).replace(/d (\S+) 140/, 'd $1 -50'),
);
O(
  'concentration-curl',
  side(
    seat({
      hip: [60, 104],
      tor: 52,
      head: 46,
      L: { to: [90, 134] },
      A: { a: [-86, 48] },
      post: (J) => [de([J.A.h[0] + 1, J.A.h[1] - 1])],
      hot: 'bi',
      arrow: cu([122, 118], [130, 104], [122, 88]),
    }),
    'cc',
  ),
);
O(
  'reverse-curl',
  side(
    stand({
      A: { a: [-90, 24] },
      post: (J) => [de([J.A.h[0] + 1, J.A.h[1]])],
      hot: 'fore',
      arrow: cu([106, 92], [120, 80], [116, 60]),
    }),
    'rc',
  ),
);
O(
  'overhead-extension',
  side(
    stand({
      A: { a: [80, 206] },
      post: (J) => [db([J.A.h[0] - 1, J.A.h[1] + 3], 100)],
      hot: 'tri',
      arrow: cu([48, 36], [44, 18], [58, 6]),
    }),
    'oe',
  ),
);
O(
  'triceps-kickback',
  side(
    hinge({
      A: { a: [196, 190] },
      post: (J) => [db([J.A.h[0] - 2, J.A.h[1]], 80)],
      hot: 'tri',
      arrow: cu([44, 104], [26, 104], [22, 92]),
    }),
    'tk',
  ),
);
O(
  'skull-crusher',
  side(
    lie({
      hip: [92, 109],
      L: { to: [126, 112], b: 1 },
      A: { a: [92, 196] },
      post: (J) => [db([J.A.h[0] - 1, J.A.h[1]], 80)],
      hot: 'triX',
    }).hot
      ? lie({
          hip: [92, 109],
          L: { to: [126, 112], b: 1 },
          A: { a: [92, 196] },
          post: (J) => [db([J.A.h[0] - 1, J.A.h[1]], 80)],
          hotp: ['h6 58,103 57,88'],
          arrow: cu([36, 74], [40, 56], [56, 52]),
        })
      : 0,
    'sc',
  ),
);
const wrist = (g, h, arr) =>
  side(
    seat({
      hip: [58, 104],
      tor: 62,
      head: 54,
      L: { to: [88, 134] },
      A: { a: [-60, 2] },
      post: (J) => [de([J.A.h[0] + 7, J.A.h[1] + g])],
      hot: h,
      arrow: arr,
    }),
    'wc',
  );
O('wrist-curl', wrist(-2, 'foreb', cu([124, 106], [132, 94], [122, 82])));
O('reverse-wrist-curl', wrist(-3, 'fore', cu([124, 106], [132, 94], [122, 82])));
// ---- core
O(
  'farmers-carry',
  front(
    fr({
      AL: { to: [60, 96] },
      AR: { to: [100, 96] },
      post: (J) => [de([J.AL.h[0], J.AL.h[1] + 2]), de([J.AR.h[0], J.AR.h[1] + 2])],
      hot: 'trapL trapR waistL waistR',
    }),
    'fc',
  )
    .replace(/f12 73,82 [^;]+/, 'f12 73,82 70,108 70,135')
    .replace(/f12 87,82 [^;]+/, 'f12 87,82 91,106 89,126'),
);
O(
  'russian-twist',
  side(
    {
      hip: [58, 124],
      tor: 62,
      head: 66,
      L: { to: [100, 130], b: 1 },
      A: { to: [92, 102], b: -1 },
      pre: [mat()],
      post: () => [db([95, 101], 90)],
      hot: 'abs',
      arrow: cu([108, 84], [124, 92], [116, 112]),
    },
    'rt',
  ),
);
O(
  'dumbbell-side-bend',
  front(
    fr({
      hip: [78, 82],
      tor: 72,
      head: 66,
      AR: { a: [-82, -88] },
      AL: { to: [70, 70], b: -1 },
      post: (J) => [de([J.AR.h[0], J.AR.h[1] + 2])],
      hot: 'waistL',
      arrow: cu([112, 26], [104, 8], [86, 8]),
    }),
    'dsb',
  ),
);
O(
  'dumbbell-wood-chop',
  front(
    fr({
      AL: { to: [108, 28], b: -1 },
      AR: { to: [112, 28], b: 1 },
      post: () => [db([112, 24], -40)],
      hot: 'waistL waistR',
      arrow: cu([44, 112], [48, 70], [92, 18]),
    }),
    'dwc',
  ).replace(/q [^;]+/, 'q 40,112 44,84 54,66'),
);
// ---- bands
const foot = [78, 139];
O(
  'band-squat',
  side(
    squat({
      tor: 72,
      A: { a: [-40, 100] },
      pre: [],
      under: (J) => [],
      post: (J) => [band([80, 139], [J.A.h[0], J.A.h[1]])],
      hot: 'quad butt',
      arrow: up(122),
    }),
    'bs',
  ),
);
O(
  'band-deadlift',
  side(
    hinge({
      A: { a: [-90, -90] },
      post: (J) => [band([74, 139], J.A.h), line('g', 5, [J.A.h[0] - 5, J.A.h[1]], [J.A.h[0] + 5, J.A.h[1]])],
      hot: 'butt ham',
      arrow: up(120, 84),
    }),
    'bd',
  ),
);
O(
  'band-pull-through',
  side(
    hinge({
      hip: [64, 88],
      A: { a: [-120, -140] },
      pre: [wall(8), band([16, 126], [56, 112])],
      post: (J) => [band([16, 126], J.A.h)],
      hot: 'butt ham',
      arrow: ar([96, 112], [114, 112]),
    }),
    'bpt',
  ).replace(/g2.5 [^;]+;/, ''),
);
O(
  'band-good-morning',
  side(
    hinge({
      A: { a: [-60, 110] },
      post: (J) => [band([J.sh[0] - 6, J.sh[1] - 8], [J.A.h[0] + 2, J.A.h[1] + 4], [74, 139])],
      hot: 'ham lowback',
      arrow: up(122, 80),
    }),
    'bgm',
  ),
);
O(
  'band-side-walk',
  front(
    {
      hip: [80, 90],
      L: { to: [62, 135] },
      R: { to: [98, 135] },
      AL: { to: [62, 92] },
      AR: { to: [98, 92] },
      post: (J) => [band(J.AL.h, [98, 139]), band(J.AR.h, [62, 139]), band([60, 139], [100, 139])],
      hot: 'outL outR',
      arrow: ar([116, 112], [138, 112]),
    },
    'bsw',
  ),
);
O(
  'monster-walk',
  front(
    {
      hip: [80, 90],
      L: { to: [56, 135] },
      R: { to: [104, 135] },
      AL: { to: [72, 74], b: -1 },
      AR: { to: [88, 74], b: 1 },
      post: (J) => [towel([J.L.k[0] - 5, J.L.k[1] - 3], [J.R.k[0] + 5, J.R.k[1] - 3])],
      hot: 'outL outR',
      post2: 0,
      arrow: dn(130, 112),
    },
    'mw',
  ),
);
const anchored = (x, y, o) => ({ pre: [wall(x)], ...o });
O(
  'band-kickback',
  side(
    {
      hip: [92, 82],
      tor: 76,
      head: 78,
      F: { to: [96, 135] },
      L: { to: [56, 120], b: 1, foot: -40 },
      A: { to: [137, 54], b: -1 },
      pre: [wall(140)],
      post: (J) => [band([140, 128], J.L.a)],
      hot: 'butt',
      arrow: cu([50, 132], [36, 126], [34, 108]),
    },
    'bk',
  ),
);
O(
  'band-side-kick',
  front(
    fr({
      hip: [72, 82],
      L: { to: [66, 135] },
      R: { to: [112, 118] },
      AL: { to: [41, 64], b: -1 },
      AR: { to: [88, 80], b: 1 },
      pre: [wall(30)],
      post: (J) => [band([38, 128], J.R.a)],
      hot: 'outR',
      arrow: cu([124, 126], [136, 116], [132, 102]),
    }),
    'bsk',
  ),
);
O(
  'band-inner-thigh',
  front(
    fr({
      hip: [92, 82],
      R: { to: [98, 135] },
      L: { to: [108, 126], b: -1 },
      AL: { to: [61, 60], b: -1 },
      AR: { to: [110, 80], b: 1 },
      pre: [wall(30)],
      post: (J) => ['f12 85,82 94,106 112,124', band([38, 128], [112, 124])],
      hot: '',
      hotp: ['h6 91,88 97,101'],
      arrow: ar([122, 120], [138, 114]),
    }),
    'bit',
  )
    .replace(/f12 85,82 [^;]+;/, '')
    .replace(/a7 81,51 [^;]+/, 'a7 81,51 60,62 41,54'),
);
O(
  'band-knee-drive',
  side(
    stand({
      hip: [84, 82],
      F: { to: [84, 135] },
      L: { to: [104, 104], b: 1 },
      A: { a: [-110, -20] },
      pre: [wall(8)],
      post: (J) => [band([16, 130], J.L.a)],
      hot: 'hipf',
      arrow: up(128, 92),
    }),
    'bkd',
  ),
);
O(
  'band-leg-curl',
  side(
    stand({
      hip: [78, 82],
      F: { to: [80, 135] },
      L: { a: [-92, 176], foot: 90 },
      A: { to: [121, 56], b: -1 },
      pre: [wall(124)],
      post: (J) => [band([124, 130], J.L.a)],
      hot: 'ham',
      arrow: cu([46, 128], [34, 118], [38, 100]),
    }),
    'blc',
  ),
);
O(
  'band-leg-extension',
  side(
    seat({
      hip: [66, 104],
      L: { a: [2, -8], foot: 70 },
      F: { to: [96, 134] },
      A: { to: [60, 106], b: 1 },
      pre: [wall(8), chair(46, 38)],
      post: (J) => [band([16, 132], J.L.a)],
      hot: 'quad',
      arrow: cu([124, 130], [134, 120], [132, 102]),
    }),
    'ble',
  ),
);
O(
  'band-leg-press',
  side(
    lie({
      hip: [72, 109],
      F: { to: [106, 112] },
      L: { a: [40, 34], foot: 120 },
      A: { to: [62, 90], b: 1 },
      post: (J) => [band(J.A.h, [J.L.f[0] + 2, J.L.f[1]])],
      hot: 'quad butt',
      arrow: ar([126, 72], [140, 62]),
    }),
    'blp',
  ),
);
O(
  'band-glute-bridge',
  side(
    {
      hip: [82, 92],
      tor: 206,
      head: 186,
      L: { to: [112, 112], b: 1 },
      A: null,
      pre: [bed()],
      post: (J) => [
        'a7 54,108 68,112 84,113',
        line('g', 5, [J.L.k[0] - 10, J.L.k[1] - 1], [J.L.k[0] - 2, J.L.k[1] + 11]),
      ],
      hot: 'butt',
      arrow: up(120, 76),
    },
    'bgb',
  ),
);
O(
  'band-knees-out',
  front(
    {
      hip: [80, 100],
      head: 90,
      L: { a: [0, 0], hide: 1 },
      R: { a: [0, 0], hide: 1 },
      AL: { to: [66, 100], b: -1 },
      AR: { to: [94, 100], b: 1 },
      pre: [box(56, 108, 48, 32), 'f12 74,103 52,112 58,135', 'f12 86,103 108,112 102,135'],
      post: () => [towel([54, 105], [106, 105]), ar([40, 112], [24, 112]), ar([120, 112], [136, 112])],
      hot: '',
      hotp: ['h6 70,100 58,104', 'h6 90,100 102,104'],
    },
    'bko',
  ),
);
const four = (o) =>
  side(
    quad({
      hip: [62, 103],
      sh: [92, 98],
      head: 8,
      F: { to: [37, 131], b: 1, foot: 180 },
      A: { to: [94, 132], b: -1 },
      ...o,
    }),
    'four',
  );
O(
  'band-donkey-kick',
  four({
    L: { a: [168, 84], foot: 0 },
    post: (J) => [band([J.L.k[0] + 6, J.L.k[1] - 3], [52, 122])],
    hot: 'butt',
    arrow: up(20, 84),
  }).replace(/g2.5 [^;]+/, 'g4 42,98 54,120'),
);
O(
  'band-calf-press',
  side(
    {
      hip: [42, 109],
      tor: 84,
      head: 86,
      L: { to: [95, 112], foot: 30 },
      A: { to: [78, 92], b: -1 },
      pre: [bed()],
      post: (J) => [band(J.A.h, [J.L.f[0] + 2, J.L.f[1]])],
      hot: 'calf',
      arrow: cu([112, 84], [126, 92], [122, 108]),
    },
    'bcp',
  ),
);
O(
  'band-toe-lift',
  side(
    {
      hip: [42, 109],
      tor: 96,
      head: 94,
      L: { to: [95, 112], foot: 100 },
      A: { to: [22, 112], b: 1 },
      pre: [bed(4, 128), wall(144)],
      post: (J) => [band([144, 106], J.L.f)],
      hot: 'shin',
      arrow: cu([116, 86], [106, 78], [94, 86]),
    },
    'btl',
  ),
);
O(
  'band-chest-fly',
  front(fr({ AL: { a: [-20, 40] }, AR: { a: [200, 140] }, hot: 'chest' }), 'x') &&
    side(
      stand({
        hip: [78, 82],
        L: { to: [62, 135] },
        F: { to: [96, 135] },
        A: { a: [-14, 8] },
        pre: [wall(8)],
        post: (J) => [band([16, 52], [J.sh[0], J.sh[1] + 2], J.A.h)],
        hot: 'chest',
      }),
      'bcf',
    ),
);
delete P['band-chest-fly'];
O(
  'band-chest-fly',
  [
    box(8, 2, 144, 6),
    'g2.5 46,8 34,46',
    'g2.5 114,8 126,46',
    'f19 66,62 94,62',
    'a7 66,62 46,58 34,46',
    'a7 94,62 114,58 126,46',
    'o10 80,66',
    'h6 68,72 92,72',
    'q 30,64 40,92 66,98',
    'q 130,64 120,92 94,98',
    'v 8,132',
  ].join(';'),
);
O(
  'band-push-up',
  side(
    {
      hip: [62, 108],
      tor: 18,
      head: 14,
      L: { to: [13, 128], b: 1, foot: -70 },
      A: { to: [92, 133], b: -1 },
      pre: [mat()],
      post: (J) => [band([J.sh[0] - 4, J.sh[1] - 9], J.A.h)],
      hot: 'chest tri',
      arrow: up(146, 92),
    },
    'bpu',
  ),
);
O(
  'band-overhead-press',
  front(
    fr({
      post: (J) => [band([64, 10], [66, 139], [94, 139], [96, 10])],
      AL: { to: [64, 8], b: 1 },
      AR: { to: [96, 8], b: -1 },
      hot: 'delL delR',
      arrow: up(124, 34),
    }),
    'bop',
  )
    .replace(/a7 69,51 [^;]+/, 'a7 69,51 60,30 64,9')
    .replace(/a7 91,51 [^;]+/, 'a7 91,51 100,30 96,9'),
);
O(
  'band-lateral-raise',
  front(
    fr({
      AL: { a: [184, 178] },
      AR: { a: [-4, 2] },
      post: (J) => [band(J.AL.h, [70, 139], [90, 139], J.AR.h), 'q 18,86 10,74 12,60', 'q 142,86 150,74 148,60'],
      hot: 'delL delR',
    }),
    'blr',
  ),
);
O(
  'band-pull-apart',
  front(
    fr({
      AL: { a: [182, 178] },
      AR: { a: [-2, 2] },
      post: (J) => [band(J.AL.h, J.AR.h), ar([22, 34], [6, 34]), ar([138, 34], [154, 34])],
      hot: 'upback',
    }),
    'bpa',
  ),
);
O(
  'band-face-pull',
  side(
    {
      hip: [70, 82],
      L: { to: [58, 135] },
      F: { to: [84, 135] },
      A: { a: [186, 54] },
      pre: [wall(144)],
      post: (J) => [band([144, 30], J.A.h)],
      hot: 'upback shob',
      arrow: ar([116, 46], [98, 46]),
    },
    'bfp',
  )
    .replace(/a7 [^;]+/, 'a7 70,51 58,44 72,28')
    .replace(/g2.5 [^;]+/, 'g2.5 144,30 74,28')
    .replace(/h6 [^;]+$/, 'h6 69,50 60,45'),
);
O(
  'band-row',
  side(
    {
      hip: [62, 82],
      L: { to: [50, 135] },
      F: { to: [76, 135] },
      A: { a: [-150, 4] },
      pre: [wall(144)],
      post: (J) => [band([144, 56], J.A.h)],
      hot: 'lat upback',
      arrow: ar([110, 78], [92, 78]),
    },
    'br',
  ),
);
O(
  'band-seated-row',
  side(
    {
      hip: [42, 109],
      tor: 92,
      head: 92,
      L: { to: [95, 112], foot: 86 },
      A: { a: [-150, 4] },
      pre: [bed()],
      post: (J) => [band(J.A.h, J.L.f, [J.L.f[0] + 4, J.L.f[1] + 6])],
      hot: 'lat upback',
      arrow: ar([92, 76], [74, 76]),
    },
    'bsr',
  ),
);
O(
  'band-lat-pulldown',
  side(
    {
      hip: [56, 84],
      tor: 76,
      head: 74,
      L: { to: [52, 135] },
      F: { to: [64, 135] },
      A: { a: [-84, 64] },
      pre: [wall(144)],
      post: (J) => [band([144, 10], J.A.h)],
      hot: 'lat',
      arrow: dn(112, 74),
    },
    'blp2',
  ),
);
O(
  'band-straight-arm-pulldown',
  side(
    {
      hip: [56, 84],
      tor: 78,
      head: 76,
      L: { to: [52, 135] },
      F: { to: [64, 135] },
      A: { a: [-42, -42] },
      pre: [wall(144)],
      post: (J) => [band([144, 10], J.A.h)],
      hot: 'lat',
      arrow: cu([122, 56], [126, 76], [112, 96]),
    },
    'bsap',
  ),
);
O(
  'band-reverse-fly',
  front(
    {
      hip: [80, 84],
      tor: 90,
      head: 90,
      len: 18,
      hl: 16,
      L: { to: [70, 135] },
      R: { to: [90, 135] },
      AL: { a: [172, 186] },
      AR: { a: [8, -6] },
      neck: false,
      post: (J) => [band(J.AL.h, [90, 139], [70, 139], J.AR.h), 'q 16,92 8,82 12,70', 'q 144,92 152,82 148,70'],
      hot: 'delL delR upback',
    },
    'brf',
  ),
);
O(
  'band-external-rotation',
  front(
    fr({
      hip: [84, 82],
      L: { to: [75, 135] },
      R: { to: [93, 135] },
      AL: { to: [66, 97] },
      AR: { a: [-88, -4] },
      pre: [wall(8)],
      post: (J) => [band([16, 74], J.AR.h)],
      hot: 'delR',
      arrow: cu([108, 92], [126, 98], [138, 86]),
    }),
    'ber',
  ).replace(/^([^;]+);/, '$1;'),
);
O(
  'band-internal-rotation',
  front(
    fr({
      hip: [84, 82],
      L: { to: [75, 135] },
      R: { to: [93, 135] },
      AL: { a: [-92, -2] },
      AR: { to: [102, 97] },
      pre: [wall(8)],
      post: (J) => [band([16, 74], J.AL.h)],
      hot: 'delL',
      arrow: cu([56, 92], [74, 100], [94, 90]),
    }),
    'bir',
  ),
);
O(
  'band-curl',
  side(
    stand({
      A: { a: [-92, 40] },
      post: (J) => [band(J.A.h, [80, 139])],
      hot: 'bi',
      arrow: cu([112, 88], [124, 74], [116, 52]),
    }),
    'bc',
  ),
);
O(
  'band-pushdown',
  side(
    {
      hip: [64, 82],
      tor: 86,
      head: 86,
      L: { to: [60, 135] },
      F: { to: [70, 135] },
      A: { a: [-94, -46] },
      pre: [wall(144)],
      post: (J) => [band([144, 10], J.A.h)],
      hot: 'tri',
      arrow: dn(112, 82),
    },
    'bpd',
  ),
);
O(
  'band-overhead-extension',
  side(
    stand({
      A: { a: [84, 206] },
      post: (J) => [band(J.A.h, [70, 139])],
      hot: 'tri',
      arrow: cu([44, 36], [40, 18], [54, 6]),
    }),
    'boe',
  ),
);
O(
  'pallof-press',
  front(
    fr({
      hip: [92, 82],
      L: { to: [82, 135] },
      R: { to: [102, 135] },
      AL: { a: [-40, 20] },
      AR: { a: [220, 160] },
      pre: [wall(8)],
      post: (J) => [band([16, 60], [92, 64])],
      hot: 'abs',
    }),
    'pf',
  ),
);
delete P['pallof-press'];
O(
  'pallof-press',
  [
    'r 8,2 6,138',
    'g2.5 14,30 88,30',
    'f19 74,92 102,92',
    'a7 74,92 72,60 88,32',
    'a7 102,92 104,60 88,32',
    'o10 88,90',
    'h6 81,82 95,82',
    'm 122,62 122,42',
    'v 34,134',
  ].join(';'),
);
O(
  'band-wood-chop',
  front(
    fr({
      hip: [86, 82],
      L: { to: [72, 135] },
      R: { to: [102, 135] },
      AL: { to: [112, 90], b: -1 },
      AR: { to: [114, 88], b: 1 },
      pre: [wall(8)],
      post: (J) => [band([16, 12], [112, 90])],
      hot: 'waistL waistR',
      arrow: cu([112, 38], [128, 54], [128, 76]),
    }),
    'bwc',
  ),
);
O(
  'band-crunch',
  side(
    {
      hip: [66, 104],
      tor: 44,
      head: 20,
      L: { to: [40, 131], b: 1, foot: 180 },
      A: { to: [108, 72], b: -1 },
      pre: [mat(8, 130), wall(144)],
      post: (J) => [band([144, 10], [104, 76])],
      hot: 'abs',
      arrow: cu([82, 46], [100, 44], [118, 54]),
    },
    'bcr',
  ),
);
O(
  'band-clamshell',
  [
    bed(),
    'r12 88,111 102,113 128,113',
    'f19 84,109 58,107',
    'r6 56,113 42,115 24,114',
    'o10 32,103',
    'a7 58,105 72,112 80,114',
    'f12 88,107 106,90 128,109',
    'g4 104,85 101,116',
    'h6 84,101 96,96',
    'm 122,84 122,68',
  ].join(';'),
);
O(
  'band-side-lying-raise',
  [
    bed(),
    'r12 84,111 112,112 138,113',
    'f19 80,109 54,107',
    'r6 52,113 38,115 20,114',
    'o10 28,103',
    'a7 54,105 68,112 76,114',
    'f12 84,107 108,94 132,81',
    'f6 132,81 141,83',
    'g4 124,80 128,116',
    'h6 82,100 100,92',
    'q 150,104 152,90 146,72',
  ].join(';'),
);
O(
  'band-ankle-out',
  [
    'f18 58,8 58,72',
    'f16 58,72 56,116',
    'f18 102,8 102,72',
    'f16 102,72 122,110',
    'g4 45,102 66,106 112,112 134,96',
    'h7 110,24 110,64',
    'q 112,130 134,130 146,112',
    'v 8,136',
  ].join(';'),
);
O(
  'band-fire-hydrant',
  [
    'r 14,135 126,5',
    'r7 60,74 52,104 52,132',
    'r7 90,74 98,104 98,132',
    'o11 75,48',
    'f22 64,78 86,78',
    'f13 64,86 64,128',
    'f13 87,85 120,70',
    'f11 120,70 126,80',
    'g4 57,112 71,112 109,82 103,69',
    'h7 88,77 103,70',
    'm 144,90 144,68',
    'v1 6,14',
  ].join(';'),
);
export default P;

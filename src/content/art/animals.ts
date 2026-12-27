// Звери: конь, кот, голубь, рыба.
import type { Ctx } from '../../types.ts';
import { al, dot, ell, limb, line, lit, paint, poly, rad, smooth } from './kit.ts';
import type { Pt } from './kit.ts';

// ─────────── конь ───────────
type Leg = [Pt, Pt, Pt, Pt];
const GAIT: Record<'stand' | 'gallop' | 'rear', Leg[]> = {
  stand: [
    [[27, -48], [29, -26], [27, -8], [30, 0]],
    [[20, -46], [19, -25], [20, -8], [23, 0]],
    [[-38, -52], [-40, -30], [-45, -14], [-41, 0]],
    [[-30, -50], [-29, -28], [-35, -13], [-31, 0]],
  ],
  gallop: [
    [[27, -50], [48, -42], [58, -26], [66, -24]],
    [[22, -48], [44, -52], [60, -44], [70, -46]],
    [[-40, -54], [-52, -34], [-72, -26], [-79, -20]],
    [[-34, -52], [-38, -32], [-60, -18], [-66, -10]],
  ],
  rear: [
    [[27, -50], [48, -50], [44, -32], [50, -30]],
    [[24, -48], [46, -60], [54, -44], [60, -45]],
    [[-40, -54], [-34, -30], [-46, -14], [-40, -2]],
    [[-34, -52], [-24, -28], [-36, -12], [-30, 0]],
  ],
}; // prettier-ignore
/** Одним цветом — силуэт; dark — дальние ноги и грива, light — блик по спине. */
export function horse(c: Ctx, pose: keyof typeof GAIT, col: string | CanvasGradient, dark = col, light?: string): void {
  c.save();
  if (pose === 'rear') {
    c.translate(-36, -4);
    c.rotate(-0.62);
    c.translate(36, 4);
  }
  const legs = GAIT[pose];
  c.save();
  if (pose === 'rear') {
    // задние ноги стоят на земле, а не летят вместе с корпусом
    c.translate(-36, -50);
    c.rotate(0.5);
    c.translate(36, 50);
  }
  limb(c, legs[3]!, [17, 9, 5.5, 8], dark);
  limb(c, legs[2]!, [22, 11, 6, 9], col);
  c.restore();
  limb(c, legs[1]!, [13, 8, 5, 7.5], dark);
  limb(c, legs[0]!, [15, 8.5, 5.5, 8], col);
  const fly = pose !== 'stand';
  limb(
    c,
    fly
      ? [
          [-47, -68],
          [-64, -76],
          [-80, -66],
          [-94, -70],
        ]
      : [
          [-47, -68],
          [-60, -62],
          [-59, -40],
          [-64, -22],
        ],
    [7, 13, 13, 1],
    dark,
  );
  smooth(c, [
    [-51, -64], [-46, -74], [-32, -78], [-10, -71], [8, -73], [20, -86], [30, -102], [38, -111], [42, -119], [45, -109], [54, -100],
    [66, -86], [67, -79], [60, -76], [50, -83], [43, -82], [38, -66], [36, -50], [27, -42], [8, -39], [-16, -42], [-30, -46], [-42, -46], [-51, -54],
  ]); // prettier-ignore
  paint(c, col);
  // грива
  limb(c, [[39, -113], [27, -104], [16, -88], fly ? [-4, -84] : [9, -72]], [5, 12, 13, 2], dark);
  if (light) {
    line(
      c,
      [
        [-44, -72],
        [-30, -76],
        [-10, -69],
        [6, -70],
      ],
      light,
      2.2,
      true,
    );
    line(
      c,
      [
        [48, -103],
        [60, -90],
      ],
      light,
      1.8,
    );
  }
  dot(c, 48, -99, 1.7, light ?? '#0000');
  c.restore();
}

// ─────────── кот ───────────
export interface Coat {
  col: string;
  dark: string;
  light: string;
  eye: string;
  stripes?: boolean;
}
export const COATS: Coat[] = [
  { col: '#c9732a', dark: '#7d3b12', light: '#f0c48a', eye: '#7fa53a', stripes: true },
  { col: '#6d6a68', dark: '#35322f', light: '#c9c3b8', eye: '#d9a420', stripes: true },
  { col: '#2a2628', dark: '#100d10', light: '#5c5457', eye: '#e0b52c' },
  { col: '#d9cfbd', dark: '#8c7c66', light: '#fbf5e6', eye: '#5b9bb0' },
];
/** Кошачья морда: центр (0,0), радиус 50. mood — насколько он вами недоволен, 0..1. */
export function catFace(c: Ctx, k: Coat, mood = 0.6, ink = k.dark): void {
  for (const s of [-1, 1]) {
    poly(c, [
      [s * 46, -10],
      [s * 47, -66],
      [s * 12, -42],
    ]);
    paint(c, k.col, ink, 2);
    poly(c, [
      [s * 40, -26],
      [s * 41, -54],
      [s * 20, -39],
    ]);
    paint(c, '#c98d84');
  }
  smooth(c, [
    [0, -46],
    [30, -42],
    [50, -18],
    [52, 12],
    [34, 36],
    [0, 44],
    [-34, 36],
    [-52, 12],
    [-50, -18],
    [-30, -42],
  ]);
  paint(c, rad(c, -14, -18, 6, 72, k.light, [0.35, k.col], [1, k.dark]), ink, 1.6);
  if (k.stripes)
    for (const s of [-1, 0, 1]) {
      line(
        c,
        [
          [s * 11, -43],
          [s * 8, -24],
        ],
        k.dark,
        4.5,
      );
      if (s)
        for (const y of [2, 13])
          line(
            c,
            [
              [s * 50, y - 3],
              [s * 36, y],
            ],
            k.dark,
            3.5,
          );
    }
  for (const s of [-1, 1]) dot(c, s * 11, 22, 15, k.light, 12);
  dot(c, 0, 36, 10, k.light, 6);
  for (const s of [-1, 1]) {
    ell(c, s * 21, -5, 12.5, 10.5, s * 0.15);
    paint(c, k.eye, ink, 2);
    dot(c, s * 20, -5, 3, '#0d0a0c', 9);
    dot(c, s * 20 - 4, -9, 2.4, '#fff');
    // тяжёлое веко
    poly(c, [
      [s * 5, -8 + mood * 7],
      [s * 36, -9 - mood * 4],
      [s * 37, -22],
      [s * 5, -20],
    ]);
    paint(c, k.col);
    line(
      c,
      [
        [s * 6, -8 + mood * 7],
        [s * 35, -9 - mood * 4],
      ],
      ink,
      2.6,
    );
  }
  poly(c, [
    [-7, 10],
    [7, 10],
    [0, 18],
  ]);
  paint(c, '#b8615c', ink, 1);
  line(
    c,
    [
      [0, 18],
      [0, 24],
    ],
    ink,
    2,
  );
  for (const s of [-1, 1]) {
    line(
      c,
      [
        [0, 24],
        [s * 8, 30],
        [s * 18, 27 + mood * 7],
      ],
      ink,
      2,
      true,
    );
    for (let i = 0; i < 3; i++)
      line(
        c,
        [
          [s * 17, 20 + i * 3],
          [s * 46, 13 + i * 7],
          [s * 76, 14 + i * 11],
        ],
        'rgba(255,250,235,.8)',
        1.2,
        true,
      );
  }
}
/** Кот сидит анфас, рост 100. */
export function catSit(c: Ctx, k: Coat, mood = 0.6): void {
  limb(
    c,
    [
      [22, -8],
      [48, -4],
      [58, -18],
      [50, -38],
    ],
    [15, 13, 11, 5],
    k.dark,
  );
  smooth(c, [
    [0, -70],
    [20, -58],
    [31, -26],
    [32, -4],
    [12, 0],
    [-12, 0],
    [-32, -4],
    [-31, -26],
    [-20, -58],
  ]);
  paint(c, rad(c, -10, -44, 4, 62, k.light, [0.3, k.col], [1, k.dark]));
  dot(c, 0, -34, 10, al(k.light, 0.7), 20);
  for (const s of [-1, 1]) {
    line(
      c,
      [
        [s * 5, -28],
        [s * 7, -3],
      ],
      k.dark,
      1.6,
    );
    dot(c, s * 11, -2, 10, k.col, 5);
    for (const d of [-3, 2])
      line(
        c,
        [
          [s * 11 + d, -4],
          [s * 11 + d, 1],
        ],
        k.dark,
        1,
      );
  }
  c.save();
  c.translate(0, -72);
  c.scale(0.5, 0.5);
  catFace(c, k, mood);
  c.restore();
}
/** Кошачий силуэт сбоку: идёт. */
export function catWalk(c: Ctx, col: string, eye?: string): void {
  for (const [x, d] of [
    [-34, -9],
    [-26, 6],
    [22, -7],
    [30, 9],
  ] as const)
    limb(
      c,
      [
        [x, -34],
        [x + d * 0.4, -16],
        [x + d, 0],
      ],
      [13, 8, 7],
      col,
    );
  limb(
    c,
    [
      [-36, -44],
      [-54, -52],
      [-58, -76],
      [-46, -90],
    ],
    [9, 8, 7, 4],
    col,
  );
  smooth(c, [
    [-42, -40],
    [-34, -52],
    [-4, -50],
    [24, -56],
    [34, -46],
    [32, -30],
    [4, -24],
    [-30, -26],
  ]);
  paint(c, col);
  dot(c, 40, -58, 16, col, 14.5);
  poly(c, [
    [27, -64],
    [28, -84],
    [39, -71],
  ]);
  paint(c, col);
  poly(c, [
    [41, -71],
    [50, -84],
    [54, -63],
  ]);
  paint(c, col);
  if (eye) for (const x of [37, 48]) dot(c, x, -60, 2.7, eye, 2.2);
}

// ─────────── птица, рыба ───────────
/** Голубь, рост 60. */
export function pigeon(c: Ctx, col = '#8d97a3', dark = '#3d4450', neck = '#4f7a6c', eye = '#d9682a', legs = '#b5513f'): void {
  for (const x of [-1, 7]) {
    line(
      c,
      [
        [x, -14],
        [x + 1, 0],
      ],
      legs,
      2.4,
    );
    line(
      c,
      [
        [x - 5, 0],
        [x + 8, 0],
      ],
      legs,
      2.2,
    );
  }
  poly(c, [
    [-20, -26],
    [-50, -14],
    [-48, -7],
    [-16, -15],
  ]);
  paint(c, dark);
  smooth(c, [
    [-24, -26],
    [-10, -36],
    [8, -42],
    [12, -52],
    [19, -59],
    [27, -56],
    [28, -47],
    [25, -36],
    [22, -22],
    [8, -11],
    [-12, -13],
  ]);
  paint(c, col);
  c.save();
  c.clip();
  dot(c, 20, -39, 13, al(neck, 0.75), 9);
  dot(c, 22, -33, 11, 'rgba(140,80,130,.45)', 6);
  c.restore();
  smooth(c, [
    [7, -36],
    [0, -38],
    [-20, -28],
    [-40, -14],
    [-20, -14],
    [2, -20],
  ]);
  paint(c, lit(dark, 0.22));
  line(
    c,
    [
      [-12, -31],
      [-19, -15],
    ],
    dark,
    3,
  );
  line(
    c,
    [
      [-4, -34],
      [-10, -16],
    ],
    dark,
    3,
  );
  poly(c, [
    [28, -53],
    [37, -49],
    [28, -48],
  ]);
  paint(c, dark);
  dot(c, 28, -52, 2, '#e8e2d4');
  dot(c, 23, -53, 2.6, eye);
  dot(c, 23.4, -53, 1.2, '#120c0c');
}
/** Рыба: центр (0,0), длина 200, голова вправо. */
export function fishPath(c: Ctx): void {
  c.beginPath();
  c.moveTo(92, 2);
  c.bezierCurveTo(70, -30, 10, -44, -62, -10);
  c.quadraticCurveTo(-80, -30, -104, -36);
  c.quadraticCurveTo(-88, 0, -102, 34);
  c.quadraticCurveTo(-78, 26, -62, 8);
  c.bezierCurveTo(6, 42, 66, 32, 92, 2);
  c.closePath();
}
export function fish(c: Ctx, o: { col?: string; dark?: string; belly?: string; ink?: string; scales?: boolean; sad?: boolean } = {}): void {
  const { col = '#7f98a6', dark = '#2d3f4e', belly = '#e6e2d0', ink = '#1c242b' } = o;
  smooth(c, [
    [34, -26],
    [10, -48],
    [-22, -36],
    [-30, -20],
  ]);
  paint(c, dark);
  poly(c, [
    [14, 26],
    [-6, 44],
    [-14, 24],
  ]);
  paint(c, dark);
  fishPath(c);
  const g = c.createLinearGradient(0, -36, 0, 34);
  g.addColorStop(0, dark);
  g.addColorStop(0.4, col);
  g.addColorStop(0.75, belly);
  g.addColorStop(1, col);
  paint(c, g, ink, 1.6);
  c.save();
  fishPath(c);
  c.clip();
  if (o.scales !== false)
    for (let x = -60; x < 46; x += 9)
      for (let y = -30; y < 30; y += 9) {
        c.beginPath();
        c.arc(x + ((y / 9) & 1) * 4.5, y, 6, -1.3, 1.3);
        c.strokeStyle = al(ink, 0.28);
        c.lineWidth = 1;
        c.stroke();
      }
  line(
    c,
    [
      [56, -30],
      [48, -4],
      [56, 26],
    ],
    al(ink, 0.7),
    2,
    true,
  );
  line(
    c,
    [
      [-90, -26],
      [-66, 0],
      [-90, 24],
    ],
    al(ink, 0.4),
    1.4,
  );
  line(
    c,
    [
      [-50, -10],
      [0, -25],
      [42, -20],
    ],
    'rgba(255,255,255,.5)',
    3,
    true,
  );
  c.restore();
  dot(c, 71, -8, 7, '#efe6c8');
  paint(c, null, ink, 1.4);
  dot(c, 71, o.sad ? -6 : -8, 3.6, '#0f0c0c');
  dot(c, 69, -11, 1.4, '#fff');
  line(
    c,
    o.sad
      ? [
          [91, 4],
          [82, 5],
          [76, 11],
        ]
      : [
          [91, 3],
          [82, 7],
          [76, 7],
        ],
    ink,
    2,
    true,
  );
  smooth(c, [
    [36, 4],
    [14, 16],
    [18, 2],
  ]);
  paint(c, dark);
}

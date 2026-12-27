// Голова и мундир начальника.
import type { Rng } from '../../core/rng.ts';
import type { Ctx } from '../../types.ts';
import { al, dot, ell, limb, lin, line, lit, oil, paint, poly, rad, smooth } from './kit.ts';
import type { Pt } from './kit.ts';

export interface Look {
  skin: string;
  light: string;
  shade: string;
  blush: string;
  hair: string;
  line: string;
  white: string;
  style: 'bald' | 'comb' | 'wave' | 'brush' | 'tuft';
  lip: 'none' | 'walrus' | 'chevron' | 'curl';
  beard: boolean;
  glasses: boolean;
  jowl: number;
  nose: number;
  brow: number;
  eyes: number;
  look: Pt;
  wart: boolean;
}
type Tone = Pick<Look, 'skin' | 'light' | 'shade' | 'blush' | 'hair' | 'line' | 'white'>;
export const TONES = {
  oil: { skin: '#d79a74', light: '#f4d2a9', shade: '#7d4433', blush: '#c4533f', hair: '#3b2c26', line: '#2a1614', white: '#efe6d2' },
  sepia: { skin: '#b89b74', light: '#e6d3ae', shade: '#5b4430', blush: '#a08058', hair: '#33261c', line: '#251a12', white: '#e8dcc0' },
} satisfies Record<string, Tone>;

export function look(r: Rng, tone: Tone, more: Partial<Look> = {}): Look {
  const style = r.pick(['bald', 'comb', 'comb', 'wave', 'brush', 'tuft'] as const),
    bare = style !== 'wave' && style !== 'brush';
  return {
    ...tone,
    hair: tone === TONES.oil ? r.pick(['#3b2c26', '#8a8178', '#5f3a22', '#d8d0c2']) : tone.hair,
    style,
    // густые усы под густой шевелюрой не даём: выходит похоже на известных лиц
    lip: r.pick(bare ? (['none', 'walrus', 'chevron', 'curl', 'walrus'] as const) : (['none', 'none', 'curl'] as const)),
    beard: r.chance(0.12),
    glasses: r.chance(0.3),
    jowl: r.float(0, 18),
    nose: r.float(0.85, 1.35),
    brow: r.float(0.3, 1),
    eyes: r.float(0, 1),
    look: [r.float(-3, 3), r.float(-1, 2.5)],
    wart: r.chance(0.3),
    ...more,
  };
}
/** Щетинистая масса: усы, брови, шевелюра. */
function bush(c: Ctx, r: Rng, pts: readonly Pt[], n: number, len: number, a: (x: number) => number, col: string, lw = 2): void {
  c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const k = r.float(0, pts.length - 1.001),
      j = Math.floor(k),
      p = pts[j]!,
      q = pts[j + 1]!,
      x = p[0] + (q[0] - p[0]) * (k - j) + r.float(-3, 3),
      y = p[1] + (q[1] - p[1]) * (k - j) + r.float(-3, 3),
      t = a(x) + r.float(-0.25, 0.25),
      L = len * r.float(0.6, 1.15);
    line(
      c,
      [
        [x, y],
        [x + Math.cos(t) * L * 0.6, y + Math.sin(t) * L * 0.5],
        [x + Math.cos(t) * L, y + Math.sin(t) * L + L * 0.12],
      ],
      lit(col, r.float(-0.35, 0.3), 0.85),
      lw * r.float(0.6, 1.3),
      true,
    );
  }
}

export function bossHead(c: Ctx, r: Rng, k: Look): void {
  const J = k.jowl,
    { skin, light, shade, line: ink } = k;
  c.lineJoin = c.lineCap = 'round';
  // уши
  for (const s of [-1, 1]) {
    ell(c, s * 82, 2, 15, 27, s * 0.12);
    paint(c, lin(c, s * 70, 0, s * 96, 0, s < 0 ? skin : shade, s < 0 ? light : skin), al(ink, 0.6), 2);
    line(
      c,
      [
        [s * 80, -12],
        [s * 90, -4],
        [s * 84, 14],
      ],
      al(shade, 0.8),
      3,
      true,
    );
  }
  const head: Pt[] = [
    [-58, -96],
    [0, -122],
    [58, -96],
    [80, -46],
    [80, 6],
    [82 + J, 58],
    [52 + J * 0.6, 100],
    [0, 112],
    [-52 - J * 0.6, 100],
    [-82 - J, 58],
    [-80, 6],
    [-80, -46],
  ];
  smooth(c, head);
  paint(c, rad(c, -30, -50, 14, 185, light, [0.38, skin], [0.75, shade], [1, lit(shade, -0.4)]), al(ink, 0.55), 2.4);
  c.save();
  smooth(c, head);
  c.clip();
  dot(c, 96, 20, 52, al(shade, 0.35), 130);
  for (const s of [-1, 1]) dot(c, s * 44, 36, 34, rad(c, s * 44, 36, 2, 34, al(k.blush, 0.5), al(k.blush, 0)));
  // синева выбритых щёк
  dot(c, 0, 92, 100, rad(c, 0, 92, 10, 92, al(k.hair, 0.26), al(k.hair, 0)), 60);
  for (const [y, w] of [
    [-72, 40],
    [-60, 46],
    [-49, 34],
  ] as const)
    line(
      c,
      [
        [-w, y + 4],
        [0, y - 3 + r.float(-2, 2)],
        [w, y + 4],
      ],
      al(shade, 0.5),
      2.2,
      true,
    );
  c.restore();
  // глаза
  for (const s of [-1, 1]) {
    const X = s * 35,
      Y = -16,
      h = 9 + k.eyes * 3;
    dot(c, X, Y - 1, 27, rad(c, X, Y, 6, 27, al(shade, 0.62), al(shade, 0)), 21);
    for (const [q, a] of [
      [17, 0.55],
      [23, 0.35],
    ] as const)
      line(
        c,
        [
          [X - 19, Y + q - 9],
          [X, Y + q],
          [X + 19, Y + q - 9],
        ],
        al(shade, a + 0.2),
        2.4,
        true,
      );
    ell(c, X, Y, 19, h);
    paint(c, k.white, al(ink, 0.8), 1.8);
    c.save();
    c.clip();
    dot(c, X + k.look[0] * 1.6, Y + k.look[1], 8.4, '#4d5a52');
    dot(c, X + k.look[0] * 1.6, Y + k.look[1], 4.2, '#0e0a0a');
    dot(c, X + k.look[0] * 1.6 - 3, Y + k.look[1] - 3, 2, '#fff');
    dot(c, X, Y - h - 5 + (1 - k.eyes) * 4, 24, skin, 9);
    c.restore();
    line(
      c,
      [
        [X - 20, Y + 1],
        [X, Y - h + (1 - k.eyes) * 4],
        [X + 20, Y + 1],
      ],
      ink,
      3.2,
      true,
    );
    // бровь
    const b = k.brow * 9;
    bush(
      c,
      r,
      [
        [X - s * 24, Y - 21 + b],
        [X, Y - 27 + b * 0.4],
        [X + s * 25, Y - 24],
      ],
      34,
      13,
      () => (s > 0 ? -0.35 : Math.PI + 0.35),
      k.hair,
      3,
    );
  }
  for (const s of [-1, 1])
    line(
      c,
      [
        [s * 6, -38],
        [s * 8, -24],
      ],
      al(shade, 0.8),
      2.6,
    );
  // нос
  const n = k.nose;
  poly(c, [
    [-6, -22],
    [8, -22],
    [22 * n, 24],
    [6, 34],
  ]);
  paint(c, al(shade, 0.3));
  line(
    c,
    [
      [-5, -20],
      [-7, 10],
    ],
    al(light, 0.75),
    5,
  );
  smooth(c, [
    [-7 * n, 6],
    [7 * n, 6],
    [23 * n, 18],
    [21 * n, 31],
    [0, 37],
    [-21 * n, 31],
    [-23 * n, 18],
  ]);
  paint(c, rad(c, -7, 14, 2, 30 * n, light, [0.35, skin], [1, shade]));
  dot(c, 0, 23, 14 * n, al(k.blush, 0.3), 11);
  for (const s of [-1, 1]) {
    line(
      c,
      [
        [s * 22 * n, 16],
        [s * 25 * n, 27],
        [s * 15 * n, 33],
      ],
      al(ink, 0.6),
      2.4,
      true,
    );
    dot(c, s * 9 * n, 33, 5, al(ink, 0.75), 2.6);
    line(
      c,
      [
        [s * 27, 26],
        [s * (46 + J * 0.3), 52],
        [s * (46 + J * 0.5), 78],
      ],
      al(shade, 0.75),
      3,
      true,
    );
  }
  dot(c, -7, 14, 4, 'rgba(255,250,235,.7)', 5);
  // рот всегда закрыт: решение принято
  const m = r.float(4, 11);
  line(
    c,
    [
      [-29, 62 + m],
      [0, 60],
      [29, 62 + m],
    ],
    al(ink, 0.9),
    3.4,
    true,
  );
  line(
    c,
    [
      [-17, 68],
      [0, 71],
      [17, 68],
    ],
    al(k.blush, 0.75),
    6,
    true,
  );
  line(
    c,
    [
      [-15, 78],
      [0, 80],
      [15, 78],
    ],
    al(shade, 0.6),
    3,
    true,
  );
  line(
    c,
    [
      [-36 - J, 104],
      [0, 116],
      [36 + J, 104],
    ],
    al(shade, 0.7),
    3,
    true,
  );
  if (k.beard)
    bush(
      c,
      r,
      [
        [-58, 66],
        [-30, 90],
        [0, 98],
        [30, 90],
        [58, 66],
      ],
      170,
      34,
      x => Math.PI / 2 - x * 0.006,
      k.hair,
      3,
    );
  if (k.lip === 'walrus')
    for (const s of [-1, 1])
      bush(
        c,
        r,
        [
          [s * 3, 43],
          [s * 18, 46],
          [s * 32, 54],
        ],
        80,
        24,
        () => Math.PI / 2 - s * 0.55,
        k.hair,
        3,
      );
  if (k.lip === 'chevron')
    bush(
      c,
      r,
      [
        [-34, 53],
        [-16, 45],
        [0, 43],
        [16, 45],
        [34, 53],
      ],
      90,
      12,
      x => Math.PI / 2 - x * 0.012,
      k.hair,
      2.4,
    );
  if (k.lip === 'curl')
    for (const s of [-1, 1]) {
      limb(
        c,
        [
          [0, 47],
          [s * 24, 50],
          [s * 50, 58],
          [s * 66, 44],
          [s * 58, 34],
        ],
        [11, 15, 8, 5, 2],
        k.hair,
      );
      line(
        c,
        [
          [s * 3, 46],
          [s * 28, 49],
          [s * 52, 55],
        ],
        lit(k.hair, 0.4, 0.6),
        1.6,
        true,
      );
    }
  if (k.wart) {
    dot(c, 48, 40, 4.5, shade);
    dot(c, 47, 39, 2.6, light);
  }
  // волосы
  for (const s of [-1, 1])
    bush(
      c,
      r,
      [
        [s * 79, -56],
        [s * 82, -30],
        [s * 79, -8],
      ],
      44,
      17,
      () => (s > 0 ? 1.2 : 1.9),
      k.hair,
      3,
    );
  if (k.style === 'comb') {
    for (let i = 0; i < 13; i++)
      line(
        c,
        [
          [-80, -48 - i * 2.4],
          [-30, -110 - i * 1.4],
          [32, -112 + i * 1.1],
          [74, -62 + i * 1.2],
        ],
        lit(k.hair, r.float(-0.2, 0.35), 0.8),
        2,
        true,
      );
  } else if (k.style === 'wave' || k.style === 'brush') {
    const up = k.style === 'brush' ? 26 : 10;
    smooth(c, [
      [-84, -38],
      [-80, -96],
      [-36, -124 - up],
      [30, -128 - up],
      [76, -102],
      [86, -40],
      [68, -74],
      [26, -92],
      [-34, -86],
      [-66, -70],
    ]);
    paint(c, k.hair);
    if (up > 20)
      bush(
        c,
        r,
        [
          [-64, -104],
          [-20, -122],
          [30, -122],
          [66, -100],
        ],
        90,
        30,
        x => -Math.PI / 2 + x * 0.007,
        k.hair,
        3,
      );
    else
      for (let i = 0; i < 16; i++)
        line(
          c,
          [
            [-72 + i * 3, -64 - i * 2],
            [-30 + i * 4, -122 + i * 0.6],
            [40 + i * 2, -118 + i],
            [80, -60 + i],
          ],
          lit(k.hair, r.float(-0.25, 0.35), 0.7),
          2.2,
          true,
        );
  } else {
    dot(c, -30, -88, 26, 'rgba(255,250,232,.55)', 11, -0.45);
    if (k.style === 'tuft')
      bush(
        c,
        r,
        [
          [-9, -116],
          [9, -117],
        ],
        16,
        26,
        x => -Math.PI / 2 + x * 0.06,
        k.hair,
        2.4,
      );
  }
  if (k.glasses) {
    for (const s of [-1, 1]) {
      ell(c, s * 35, -14, 26, 23);
      paint(c, 'rgba(235,245,235,.16)', ink, 4);
      line(
        c,
        [
          [s * 22, -26],
          [s * 33, -30],
        ],
        'rgba(255,255,255,.7)',
        3,
      );
      line(
        c,
        [
          [s * 61, -18],
          [s * 82, -16],
        ],
        ink,
        4,
      );
    }
    line(
      c,
      [
        [-9, -15],
        [0, -19],
        [9, -15],
      ],
      ink,
      4,
      true,
    );
  }
}

export interface Uniform {
  cloth: string;
  trim: string;
  ink: string;
  epaulettes: boolean;
  sash?: string;
  shirt?: string;
}
/** Бюст под головой: мундир или пиджак. */
export function bossBody(c: Ctx, r: Rng, u: Uniform, skin: Pick<Look, 'skin' | 'shade'>): void {
  c.lineJoin = c.lineCap = 'round';
  poly(c, [
    [-46, 70],
    [46, 70],
    [56, 132],
    [-56, 132],
  ]);
  paint(c, lin(c, -50, 0, 50, 0, skin.skin, skin.shade));
  dot(c, 0, 104, 56, al(skin.shade, 0.7), 20);
  const body: Pt[] = [
    [-54, 112],
    [-150, 142],
    [-206, 178],
    [-232, 330],
    [-240, 470],
    [240, 470],
    [232, 330],
    [206, 178],
    [150, 142],
    [54, 112],
  ];
  smooth(c, body);
  paint(c, lin(c, -210, 100, 210, 330, lit(u.cloth, 0.22), [0.4, u.cloth], [1, lit(u.cloth, -0.6)]), al(u.ink, 0.7), 3);
  for (const s of [-1, 1]) {
    line(
      c,
      [
        [s * 158, 210],
        [s * 146, 280],
        [s * 152, 400],
      ],
      al(u.ink, 0.55),
      6,
      true,
    );
    line(
      c,
      [
        [s * 170, 230],
        [s * 182, 300],
      ],
      lit(u.cloth, 0.3, 0.4),
      5,
    );
  }
  if (u.epaulettes) {
    // стоячий воротник и борт
    smooth(c, [
      [-60, 100],
      [0, 124],
      [60, 100],
      [66, 146],
      [0, 170],
      [-66, 146],
    ]);
    paint(c, u.trim, al(u.ink, 0.8), 3);
    line(
      c,
      [
        [0, 122],
        [0, 460],
      ],
      al(u.ink, 0.75),
      4,
    );
    for (const s of [-1, 1]) {
      line(
        c,
        [
          [s * 14, 134],
          [s * 46, 124],
        ],
        '#e6c468',
        5,
      );
      line(
        c,
        [
          [s * 16, 146],
          [s * 50, 135],
        ],
        '#e6c468',
        3,
      );
    }
    for (let y = 190; y < 460; y += 46)
      for (const s of [-1, 1]) {
        dot(c, s * 20, y, 8, rad(c, s * 20 - 3, y - 3, 1, 9, '#fff0b8', [0.4, '#d8a93f'], [1, '#6e4714']));
      }
    for (const s of [-1, 1]) {
      c.save();
      c.translate(s * 166, 150);
      c.rotate(s * 0.32);
      for (let i = -5; i <= 5; i++)
        limb(
          c,
          [
            [i * 9, 6],
            [i * 9.4 + s * 3, 36],
          ],
          [8, 7],
          i % 2 ? '#d9ab42' : '#a87722',
        );
      ell(c, 0, 2, 58, 19);
      paint(c, rad(c, -12, -6, 4, 60, '#ffeeb0', [0.4, '#dcae45'], [1, '#7d5317']), al(u.ink, 0.7), 2);
      line(
        c,
        [
          [-40, 0],
          [40, 0],
        ],
        al(u.ink, 0.35),
        3,
      );
      c.restore();
    }
  } else {
    // пиджак, рубашка, галстук
    poly(c, [
      [-52, 108],
      [52, 108],
      [0, 292],
    ]);
    paint(c, u.shirt ?? '#ece4d2', al(u.ink, 0.5), 2);
    poly(c, [
      [-13, 132],
      [13, 132],
      [23, 252],
      [0, 282],
      [-23, 252],
    ]);
    paint(c, lin(c, -20, 0, 24, 0, lit(u.trim, 0.15), lit(u.trim, -0.45)), al(u.ink, 0.6), 2);
    poly(c, [
      [-17, 118],
      [17, 118],
      [12, 140],
      [-12, 140],
    ]);
    paint(c, u.trim, al(u.ink, 0.6), 2);
    for (const s of [-1, 1]) {
      poly(c, [
        [s * 50, 98],
        [s * 8, 126],
        [s * 42, 156],
        [s * 66, 118],
      ]);
      paint(c, lit(u.shirt ?? '#ece4d2', s > 0 ? -0.18 : 0.2), al(u.ink, 0.5), 2);
      poly(c, [
        [s * 62, 112],
        [s * 104, 132],
        [s * 116, 196],
        [s * 88, 204],
        [0, 318],
        [s * 2, 292],
      ]);
      paint(c, lit(u.cloth, s > 0 ? -0.25 : 0.12), al(u.ink, 0.7), 2.5);
    }
  }
  if (u.sash) {
    const P: Pt[] = [
      [-128, 142],
      [-72, 128],
      [196, 420],
      [150, 470],
    ];
    poly(c, P);
    paint(c, lin(c, -100, 140, 170, 440, lit(u.sash, 0.2), u.sash, lit(u.sash, -0.4)), al(u.ink, 0.6), 2);
    line(
      c,
      [
        [-114, 148],
        [158, 458],
      ],
      '#e6c468',
      3,
    );
    line(
      c,
      [
        [-84, 136],
        [186, 424],
      ],
      '#e6c468',
      3,
    );
  }
}

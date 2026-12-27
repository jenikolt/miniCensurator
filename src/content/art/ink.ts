// Рисунок тушью.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { catWalk, fishPath, horse } from './animals.ts';
import { birch, maria, person } from './figures.ts';
import { TAU, al, at, blob, doc, dot, limb, lin, line, noise, paint, rad, sheet, smooth, tex, text, variant, vignette } from './kit.ts';
import type { Pt } from './kit.ts';

// ─────────── тушь ───────────
export function ink(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      peaks: ['moon', 'tree'],
      carp: ['fish'],
      cat: ['cat', 'moon'],
      horse: ['horse'],
      birch: ['birch', 'tree', 'moon'],
    }),
    f = noise(r),
    K = '#1a1716';
  sheet(c, w, h, r, r.pick(['#ece2ca', '#e8dcc0', '#efe8d6']), 0.45);
  /** Размывка: слои одной капли. */
  const wash = (pts: Pt[], a: number, n = 4) => {
    for (let i = 0; i < n; i++) {
      smooth(
        c,
        pts.map(([x, y]): Pt => [x + r.float(-7, 7), y + r.float(-7, 7)]),
      );
      c.fillStyle = `rgba(34,32,34,${a / n})`;
      c.fill();
    }
  };
  /** Удар кистью: полусухой хвост. */
  const stroke = (pts: Pt[], ws: number[], a = 0.92) => {
    limb(c, pts, ws, al(K, a));
    const e = pts.at(-1)!,
      p = pts.at(-2)!,
      W = Math.max(...ws);
    for (let i = 0; i < 6; i++) {
      const o = r.float(-0.4, 0.4) * W;
      line(
        c,
        [
          [p[0] + o, p[1] + o * 0.5],
          [e[0] + o * 0.7, e[1] + o * 0.4],
        ],
        i % 2 ? al(K, 0.6) : 'rgba(236,226,202,.5)',
        r.float(0.6, 1.8),
      );
    }
  };
  const moon = (x: number, y: number, R: number) => {
    // луну не рисуют, вокруг неё темнят
    dot(c, x, y, R * 2.6, rad(c, x, y, R, R * 2.6, 'rgba(50,48,54,.42)', 'rgba(50,48,54,0)'));
    dot(c, x, y, R, '#f7f0dc');
    maria(c, x, y, R, 'rgba(90,86,80,.14)');
  };
  let titles: string[], tags: (Tag | false)[];
  const sx = r.chance(0.5) ? 0.86 : 0.14;
  if (v === 'peaks') {
    moon(w * (1 - sx) + (sx > 0.5 ? 60 : -60), h * 0.17, 52);
    for (let i = 0; i < 4; i++) {
      const b = h * (0.46 + i * 0.13),
        amp = 260 - i * 46,
        q = r.float(0, 30);
      c.beginPath();
      c.moveTo(0, b + 90);
      for (let x = 0; x <= w + 6; x += 6) c.lineTo(x, b - amp * f(x / (92 + i * 14) + q, i * 3) ** 1.6 - 12 * f(x / 13 + q, i));
      c.lineTo(w, b + 90);
      c.fillStyle = lin(c, 0, b - amp * 0.9, 0, b + 80, `rgba(38,36,40,${0.3 + i * 0.16})`, 'rgba(38,36,40,0)');
      c.fill();
    }
    // сосна на утёсе и чиновник с бумагами: пришёл описать туман
    const L: Pt[] = [
      [-20, h * 0.7],
      [w * 0.24, h * 0.71],
      [w * 0.4, h * 0.76],
      [w * 0.37, h * 0.85],
      [w * 0.2, h * 1.04],
      [-20, h * 1.04],
    ];
    wash(L, 0.95, 5);
    for (let i = 0; i < 26; i++)
      stroke(
        [
          [r.float(0, w * 0.32), h * r.float(0.74, 0.95)],
          [r.float(0, w * 0.3), h * r.float(0.76, 1)],
        ],
        [r.float(2, 7), 1],
        0.4,
      );
    stroke(
      [
        [w * 0.13, h * 0.73],
        [w * 0.17, h * 0.6],
        [w * 0.1, h * 0.5],
        [w * 0.2, h * 0.42],
      ],
      [30, 22, 15, 7],
    );
    for (const [x, y, d] of [
      [0.2, 0.42, 1],
      [0.3, 0.49, 1],
      [0.03, 0.5, -1],
      [0.34, 0.57, 1],
      [0.12, 0.37, -1],
    ] as const) {
      stroke(
        [
          [w * 0.14, h * (y + 0.05)],
          [w * x, h * y],
        ],
        [8, 4],
      );
      for (let i = 0; i < 26; i++) {
        const a = r.float(Math.PI, TAU);
        line(
          c,
          [
            [w * x + i * 1.6 * d - 20 * d, h * y + 3],
            [w * x + i * 1.6 * d - 20 * d + Math.cos(a) * 28, h * y + Math.sin(a) * 22],
          ],
          al(K, 0.75),
          1.6,
        );
      }
    }
    at(c, w * 0.31, h * 0.725, 0.62, 0, () => person(c, { coat: '#8a3a2c', dark: K, skin: '#e8d6b4', hat: 1, bag: 1, back: true }));
    for (let i = 0; i < 5; i++)
      line(
        c,
        [
          [w * 0.62 + i * 22, h * 0.36 + (i % 2) * 12],
          [w * 0.628 + i * 22, h * 0.355 + (i % 2) * 12 + 5],
          [w * 0.64 + i * 22, h * 0.36 + (i % 2) * 12],
        ],
        K,
        2,
        true,
      );
    titles = [
      'Туман, не согласованный с горами',
      'Чиновник описывает пустоту',
      'Горы делают вид',
      'Инвентаризация тумана',
      'Гора молчит третий квартал',
      'Пришёл проверить вечность',
    ];
    tags = ['moon', 'tree'];
  } else if (v === 'carp') {
    for (let i = 0; i < 6; i++) wash(blob(r, r.float(60, w - 60), r.float(60, h - 60), r.float(70, 130), 34, 0.3), 0.13);
    for (let i = 0; i < 3; i++) {
      const red = i === 1;
      at(
        c,
        w * [0.4, 0.6, 0.42][i]!,
        h * [0.2, 0.48, 0.74][i]!,
        1.95,
        [0.45, -0.35, 0.15][i]!,
        () => {
          fishPath(c);
          paint(
            c,
            lin(
              c,
              0,
              -34,
              0,
              34,
              red ? 'rgba(178,48,28,.95)' : 'rgba(30,28,30,.92)',
              red ? 'rgba(214,100,60,.5)' : 'rgba(70,68,70,.35)',
              'rgba(240,232,210,.1)',
            ),
          );
          c.save();
          fishPath(c);
          c.clip();
          for (let x = -60; x < 40; x += 11)
            for (let y = -34; y < 10; y += 10) {
              c.beginPath();
              c.arc(x + ((y / 10) & 1) * 5, y, 7, -1.2, 1.2);
              paint(c, null, 'rgba(240,230,205,.5)', 1.4);
            }
          c.restore();
          for (const s of [-1, 1])
            limb(
              c,
              [
                [-70, 0],
                [-96, s * 14],
                [-126, s * 38],
              ],
              [10, 16, 1],
              al(K, 0.65),
            );
          limb(
            c,
            [
              [30, 20],
              [16, 44],
              [-8, 52],
            ],
            [12, 9, 1],
            al(K, 0.7),
          );
          limb(
            c,
            [
              [20, -30],
              [-2, -48],
              [-30, -42],
            ],
            [6, 9, 1],
            al(K, 0.7),
          );
          dot(c, 72, -8, 6, '#efe6cf');
          dot(c, 73, -8, 3.2, K);
          for (const s of [0, 1])
            line(
              c,
              [
                [90, 4],
                [104, 8 + s * 10],
                [102, 20 + s * 10],
              ],
              K,
              1.6,
              true,
            );
        },
        i === 1,
      );
    }
    for (let i = 0; i < 7; i++) {
      const x = w * r.float(0.02, 0.98);
      stroke(
        [
          [x, h + 10],
          [x + 14, h * 0.86],
          [x + r.float(-40, 60), h * r.float(0.7, 0.8)],
        ],
        [9, 7, 1],
        0.6,
      );
    }
    titles = [
      'Карп идёт против резолюции',
      'Три рыбы, одна докладывает',
      'Молчат по-разному',
      'Рыбный день, тушь',
      'Красный карп под наблюдением',
      'Плывут, пока сохнет',
    ];
    tags = ['fish'];
  } else if (v === 'cat') {
    moon(w * 0.5, h * 0.36, 178);
    stroke(
      [
        [-20, h * 0.78],
        [w * 0.3, h * 0.72],
        [w * 0.66, h * 0.75],
        [w + 20, h * 0.66],
      ],
      [44, 34, 26, 12],
    );
    for (const [x, y] of [
      [0.72, 0.6],
      [0.86, 0.55],
      [0.14, 0.62],
    ] as const)
      stroke(
        [
          [w * (x - 0.05), h * 0.74],
          [w * x, h * y],
        ],
        [11, 3],
      );
    for (let i = 0; i < 26; i++) {
      const [x, y] = [
        ...r.pick([
          [w * 0.14, h * 0.62],
          [w * 0.72, h * 0.6],
          [w * 0.86, h * 0.55],
          [w * 0.68, h * 0.68],
        ]),
      ].map(q => q + r.float(-34, 34)) as Pt;
      for (let j = 0; j < 5; j++) dot(c, x + Math.cos(j * 1.256) * 6, y + Math.sin(j * 1.256) * 6, 5, 'rgba(190,52,36,.75)');
    }
    at(c, w * 0.46, h * 0.735, 3, 0, () => catWalk(c, K, '#d9a82c'));
    titles = [
      'Кот занял луну',
      'Ночь прошла мимо кота',
      'Семь ударов кистью, один кот',
      'Не мяукает по существу',
      'Луна в тени кота',
      'Кот идёт на доклад',
    ];
    tags = ['cat', 'moon'];
  } else if (v === 'horse') {
    wash(blob(r, w * 0.5, h * 0.84, 330, 34, 0.25), 0.4);
    const rear = r.chance(0.5);
    at(c, w * (sx > 0.5 ? 0.46 : 0.6) + (rear ? 30 : 0), h * 0.82, rear ? 3.7 : 3.4, 0, () =>
      horse(c, rear ? 'rear' : 'gallop', lin(c, 0, -115, 0, 0, '#171413', '#5a5450'), '#2a2624', 'rgba(236,226,202,.35)'),
    );
    for (let i = 0; i < 16; i++)
      stroke(
        [
          [r.float(0, w), h * r.float(0.79, 0.88)],
          [r.float(0, w), h * r.float(0.8, 0.9)],
        ],
        [r.float(2, 6), 1],
        0.35,
      );
    for (let i = 0; i < 22; i++) dot(c, r.float(20, w * 0.6), h * r.float(0.72, 0.86), r.float(2, 8), al(K, r.float(0.2, 0.7)));
    titles = [
      'Конь ускакал с докладом',
      'Лошадь в четыре мазка и выговор',
      'Скачет, тушь не высохла',
      'Без седока и последствий',
      'Конь, вид на побег',
    ];
    tags = ['horse'];
  } else {
    moon(w * (sx > 0.5 ? 0.32 : 0.68), h * 0.2, 66);
    for (let i = 0; i < 3; i++)
      wash(
        [
          [-30, h * (0.66 + i * 0.08)],
          [w * 0.3, h * (0.6 + i * 0.09)],
          [w * 0.7, h * (0.64 + i * 0.08)],
          [w + 30, h * (0.6 + i * 0.1)],
          [w + 30, h * (0.74 + i * 0.09)],
          [-30, h * (0.76 + i * 0.09)],
        ],
        0.2,
      );
    for (const [x, b, s] of [
      [0.14, 0.84, 0.8],
      [0.64, 0.88, 0.86],
      [0.4, 0.97, 1.08],
    ] as const)
      at(
        c,
        w * (sx > 0.5 ? x : 1 - x),
        h * b,
        1,
        0,
        () => (
          wash(blob(r, 30, 4, 90, 10, 0.2), 0.5),
          birch(c, r, h * 0.78 * s, 30 * s, ['#2a2626', '#57524e', '#8a8278'], { bark: '#f4eedc', ink: K, leaves: 110, size: 7 })
        ),
      );
    for (let i = 0; i < 40; i++)
      stroke(
        [
          [r.float(0, w), h],
          [r.float(0, w) * 0 + i * (w / 40), h * r.float(0.9, 0.96)],
        ].map(([, y]): Pt => [i * (w / 40) + r.float(-6, 6), y!]),
        [4, 1],
        0.6,
      );
    titles = [
      'Берёзы в чужом жанре',
      'Три берёзы, одна подозрительна',
      'Чёрным по белому стволу',
      'Тушь по берёсте',
      'Луна меж свидетелей',
    ];
    tags = ['birch', 'tree', 'moon'];
  }
  // красная печать и столбик знаков, которых нет ни в одной азбуке
  const px = sx * w,
    py = h * (v === 'peaks' ? 0.62 : 0.06);
  for (let i = 0; i < 5; i++)
    at(c, px, py + 30 + i * 40, 1, 0, () => {
      for (let j = 0, n = r.int(3, 5); j < n; j++) {
        const y = -14 + j * (26 / n),
          a = r.chance(0.6);
        stroke(
          a
            ? [
                [-13, y + r.float(-2, 2)],
                [13, y - 3],
              ]
            : [
                [r.float(-10, 8), -16],
                [r.float(-10, 8), 14],
              ],
          [4.5, 2.4],
          0.95,
        );
      }
    });
  at(c, px, py + 250, 1, r.float(-0.05, 0.05), () => {
    smooth(c, [
      [-27, -27],
      [0, -28],
      [27, -27],
      [28, 0],
      [27, 27],
      [0, 28],
      [-27, 27],
      [-28, 0],
    ]);
    paint(c, 'rgba(180,38,26,.92)');
    text(c, 'НЕ', 0, -2, 'osw', 22, '#f3e6cc');
    text(c, 'ТО', 0, 21, 'osw', 22, '#f3e6cc');
  });
  tex(c, w, h, 'fibre', 0.4);
  vignette(c, w, h, 0.16, '110,70,20');
  return doc(r, titles, ['тушь, бумага, одно дыхание', 'тушь, мокрая бумага', 'монохром, тушь, печать «не то»'], tags);
}

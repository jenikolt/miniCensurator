// Гравюра на дереве: волна и чиновник.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { catWalk, fish } from './animals.ts';
import { maria, person } from './figures.ts';
import { at, doc, dot, ell, fill, limb, lin, line, paint, poly, smooth, tex, variant, vignette } from './kit.ts';
import type { Pt } from './kit.ts';

// ─────────── гравюра на дереве ───────────
export function woodcut(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { desk: ['sun'], tow: ['fish', 'sun'], night: ['moon', 'cat'] }),
    night = v === 'night',
    K = '#17263c',
    paper = '#ece0c2',
    blues = night ? ['#142440', '#22406a', '#3f6a90', '#8fb0b4'] : ['#1c3a64', '#2f6088', '#5f94a6', '#a9c8bc'];
  fill(c, w, h, paper);
  // небо: растяжка краски по доске
  fill(
    c,
    w,
    h * 0.62,
    night
      ? lin(c, 0, 0, 0, h * 0.6, '#0f1c36', '#2c4a70', '#8fa6a8')
      : v === 'desk'
        ? lin(c, 0, 0, 0, h * 0.6, '#b8402a', '#e0a070', paper, '#e6d0a0')
        : lin(c, 0, 0, 0, h * 0.6, '#2f6088', '#b8ccb8', paper),
  );
  const [ox, oy, R] = [w * 0.68, h * 0.2, night ? 74 : 92];
  dot(c, ox, oy, R, night ? '#f2e9cc' : '#c22f1f');
  if (night) maria(c, ox, oy, R, 'rgba(120,130,130,.28)');
  // облака полосами
  for (let i = 0; i < 4; i++) {
    const [x, y, W] = [w * r.float(0.02, 0.6), h * (0.08 + i * 0.075), r.float(150, 300)];
    if (y > oy - R - 40 && y < oy + R && x + W > ox - R - 10) continue;
    c.fillStyle = night ? 'rgba(200,214,210,.28)' : 'rgba(244,234,208,.85)';
    c.beginPath();
    c.roundRect(x, y, W, 17, 9);
    c.roundRect(x + 44, y + 15, W * 0.7, 15, 8);
    c.fill();
  }
  // гора-картотека вдали
  const gy = h * 0.47;
  poly(c, [
    [w * 0.02, gy + 40],
    [w * 0.2, gy - 96],
    [w * 0.25, gy - 96],
    [w * 0.46, gy + 40],
  ]);
  paint(c, night ? '#24385a' : '#7a98a0', K, 2.4);
  poly(c, [
    [w * 0.133, gy - 45],
    [w * 0.2, gy - 96],
    [w * 0.25, gy - 96],
    [w * 0.325, gy - 45],
    [w * 0.28, gy - 58],
    [w * 0.24, gy - 40],
    [w * 0.19, gy - 58],
  ]);
  paint(c, '#f4ecd6', K, 1.6);
  /** Вал: спина, нависшая губа, полосы веером и пена-когти. */
  const wave = (x: number, y: number, s: number, flip: boolean, tone: number) =>
    at(
      c,
      x,
      y,
      s,
      0,
      () => {
        const back: Pt[] = [
            [40, -168],
            [-40, -132],
            [-112, -26],
            [-196, 110],
            [-310, 200],
            [-420, 240],
          ],
          face: Pt[] = [
            [96, -112],
            [52, -74],
            [34, -8],
            [58, 84],
            [138, 160],
            [330, 214],
          ],
          lip: Pt[] = [
            [40, -168],
            [104, -160],
            [152, -118],
            [164, -60],
            [132, -92],
          ];
        smooth(c, [...[...back].reverse(), ...lip.slice(1), ...face, [360, 460], [-440, 460]]);
        paint(c, blues[tone]!, K, 3.4 / s);
        c.save();
        c.clip();
        for (let j = 1; j < 12; j++) {
          const t = j / 12,
            p = back.map(([X, Y], i): Pt => [X + (face[i]![0] - X) * t, Y + (face[i]![1] - Y) * t]),
            pale = j % 3 === 0;
          line(c, p, pale ? blues[3]! : blues[Math.min(3, tone + (j % 2))]!, pale ? 12 : 8, true);
          if (pale)
            line(
              c,
              p.map(([X, Y]): Pt => [X + 7, Y + 5]),
              K,
              1.6,
              true,
            );
        }
        c.restore();
        line(c, face, K, 3 / s, true);
        const foam: Pt[] = [
          [-84, -78],
          [-44, -128],
          [6, -160],
          [62, -172],
          [116, -154],
          [152, -116],
          [164, -62],
        ];
        for (const [col, extra] of [
          [K, 5],
          ['#f6efdc', 0],
        ] as const) {
          limb(
            c,
            foam,
            [10, 26, 34, 38, 38, 32, 18].map(q => q + extra),
            col,
          );
          foam.forEach(([X, Y], i) => {
            if (i < 1) return;
            for (let q = 0; q < 3; q++) {
              const a = -0.5 + i * 0.3 + q * 0.42,
                L = 32 + ((i * 7 + q * 5) % 4) * 6,
                e: Pt = [X + q * 13 - 10, Y + 4 + q * 5];
              limb(
                c,
                [
                  e,
                  [e[0] + Math.cos(a) * L * 0.7, e[1] + Math.sin(a) * L * 0.7],
                  [e[0] + Math.cos(a + 0.7) * L, e[1] + Math.sin(a + 0.7) * L],
                ],
                [15 + extra, 10 + extra, 1.5 + extra * 0.7],
                col,
              );
            }
          });
        }
        for (let i = 0; i < 20; i++) {
          dot(c, 130 + r.float(-110, 90), -150 + r.float(-70, 80), r.float(2, 6), '#f6efdc');
          paint(c, null, K, 1.2);
        }
      },
      flip,
    );
  const swell = (y: number, tone: number, amp: number) => {
    const p: Pt[] = [];
    for (let x = -40; x <= w + 40; x += 40) p.push([x, y - amp * Math.sin(x / 74 + y) - r.float(0, 8)]);
    smooth(c, [...p, [w + 60, h + 80], [-60, h + 80]]);
    paint(c, blues[tone]!, K, 3);
    for (let j = 1; j < 4; j++)
      line(
        c,
        p.map(([X, Y]): Pt => [X, Y + j * 15]),
        j % 2 ? blues[Math.min(3, tone + 2)]! : K,
        j % 2 ? 6 : 1.4,
        true,
      );
  };
  c.fillStyle = blues[2]!;
  c.fillRect(0, gy + 30, w, h);
  swell(gy + 44, 2, 7);
  wave(w * 0.16, h * 0.53, 0.7, false, 1);
  const tags: Tag[] = [];
  /** Лодка под бумагами. */
  const boat = (x: number, y: number, s: number, rot: number, fn: () => void) =>
    at(c, x, y, s, rot, () => {
      fn();
      smooth(c, [
        [-150, -34],
        [-120, 0],
        [-60, 20],
        [60, 20],
        [124, 0],
        [158, -44],
        [110, -14],
        [0, -4],
        [-100, -12],
      ]);
      paint(c, '#b8844a', K, 3);
      line(
        c,
        [
          [-126, -8],
          [0, 8],
          [128, -12],
        ],
        K,
        1.8,
        true,
      );
      line(
        c,
        [
          [-104, 4],
          [0, 14],
          [104, 2],
        ],
        '#e0b878',
        3,
        true,
      );
    });
  const clerk = (x: number) => at(c, x, -2, 1.35, 0, () => person(c, { coat: '#3a3230', dark: K, skin: '#ecd0a4', hat: 1 }));
  const flying = (x: number, y: number, n: number) => {
    for (let i = 0; i < n; i++)
      at(c, x + i * r.float(26, 46), y - i * r.float(14, 34) + r.float(-20, 20), r.float(0.7, 1.2), r.float(-1, 1), () => {
        smooth(c, [
          [-16, -20],
          [2, -24],
          [16, -18],
          [14, 18],
          [0, 24],
          [-15, 20],
        ]);
        paint(c, '#f6efdc', K, 1.8);
        for (let q = 0; q < 4; q++)
          line(
            c,
            [
              [-9, -12 + q * 7],
              [9, -13 + q * 7],
            ],
            K,
            1.3,
          );
      });
  };
  let titles: string[];
  if (v === 'desk') {
    tags.push('sun');
    boat(w * 0.56, h * 0.67, 1.12, -0.1, () => {
      clerk(-34);
      c.fillStyle = '#8a5a30';
      c.fillRect(0, -62, 104, 11);
      c.strokeStyle = K;
      c.lineWidth = 2.4;
      c.strokeRect(0, -62, 104, 11);
      for (const q of [8, 90]) c.fillRect(q, -52, 8, 50);
      for (let i = 0; i < 6; i++) {
        c.fillStyle = i % 2 ? '#f6efdc' : '#e0d2aa';
        c.fillRect(56 + (i % 3) * 2, -70 - i * 8, 38, 8);
        c.strokeRect(56 + (i % 3) * 2, -70 - i * 8, 38, 8);
      }
      line(
        c,
        [
          [-14, -64],
          [16, -70],
        ],
        K,
        5,
      );
    });
    flying(w * 0.62, h * 0.5, 6);
    titles = [
      'Шторм в приёмные часы',
      'Чиновник не покидает стола',
      'Большая волна поправок',
      'Девятый вал отчётности',
      'Обслуживание не прекращалось',
      'Бумаги по ветру, подпись на месте',
    ];
  } else if (v === 'tow') {
    tags.push('fish', 'sun');
    boat(w * 0.36, h * 0.7, 0.98, 0.06, () => {
      clerk(-40);
      at(c, 44, 0, 1.2, 0, () => person(c, { coat: '#a8442c', dark: K, skin: '#ecd0a4', hat: 2, bag: 2 }));
    });
    line(
      c,
      [
        [w * 0.55, h * 0.66],
        [w * 0.66, h * 0.6],
        [w * 0.74, h * 0.56],
      ],
      K,
      3,
      true,
    );
    at(c, w * 0.77, h * 0.5, 1.45, -0.72, () => fish(c, { col: '#c9603a', dark: '#7a2418', belly: '#f4e4bc', ink: K }));
    titles = [
      'Рыба тянет учреждение',
      'Служебный транспорт сопротивляется',
      'Командировка против течения',
      'Буксир с чешуёй',
      'Рыба знает дорогу и молчит',
    ];
  } else {
    tags.push('moon', 'cat');
    boat(w * 0.55, h * 0.68, 1.12, -0.07, () => {
      at(c, -14, -8, 1.55, 0, () => catWalk(c, '#14141c', '#f0c84a'));
      line(
        c,
        [
          [104, -10],
          [104, -110],
        ],
        K,
        5,
      );
      ell(c, 104, -126, 17, 22);
      paint(c, '#f4c45a', K, 2.4);
      for (const q of [-8, 0, 8])
        line(
          c,
          [
            [90, -126 + q],
            [118, -126 + q],
          ],
          'rgba(120,60,20,.6)',
          1.4,
        );
    });
    titles = [
      'Кот вышел в море по делу',
      'Ночная переправа кота',
      'Луна, волна, кот без билета',
      'Кот не признаёт шторма',
      'Рыба кончилась, поплыл сам',
    ];
  }
  swell(h * 0.72, 1, 12);
  wave(w * (v === 'tow' ? 0.1 : 0.88), h * (v === 'tow' ? 0.9 : 0.86), 0.92, v !== 'tow', 0);
  swell(h * 0.92, 0, 14);
  if (v === 'desk')
    for (let i = 0; i < 34; i++) {
      const [x, y] = [r.float(-40, w), r.float(0, h * 0.8)];
      line(
        c,
        [
          [x, y],
          [x - 26, y + 74],
        ],
        'rgba(23,38,60,.35)',
        1.4,
      );
    }
  // картуш с выдуманными знаками
  at(c, 58, 66, 1, 0, () => {
    c.fillStyle = '#c22f1f';
    c.fillRect(-24, -34, 48, 208);
    c.fillStyle = '#f2e6c6';
    c.fillRect(-19, -29, 38, 198);
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 4; j++) {
        const y = -14 + i * 38 + j * 7;
        line(
          c,
          r.chance(0.6)
            ? [
                [-12, y],
                [12, y - 2],
              ]
            : [
                [r.float(-9, 9), y - 6],
                [r.float(-9, 9), y + 9],
              ],
          K,
          3,
        );
      }
  });
  tex(c, w, h, 'wood', 0.75, 'source-over', 1.3, 2);
  tex(c, w, h, 'fibre', 0.3);
  tex(c, w, h, 'grain', 0.5);
  c.strokeStyle = paper;
  c.lineWidth = 34;
  c.strokeRect(0, 0, w, h);
  c.strokeStyle = K;
  c.lineWidth = 2.6;
  c.strokeRect(18, 18, w - 36, h - 36);
  vignette(c, w, h, 0.14, '90,60,20');
  return doc(r, titles, ['гравюра на дереве, 5 досок', 'цветная ксилография', 'доска, краска, волнение'], tags);
}

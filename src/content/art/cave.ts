// Наскальная роспись.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { horse } from './animals.ts';
import { queue } from './figures.ts';
import { TAU, al, at, doc, dot, fill, limb, lin, line, lit, paint, poly, rad, smooth, tex, variant, vignette } from './kit.ts';
import type { Pt } from './kit.ts';

// ─────────── пещера ───────────
export function cave(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { meeting: ['boss', 'sun'], queue: ['queue', 'moon'], hunt: ['horse', 'sun'] }),
    base = r.pick(['#c9a06a', '#b98d5c', '#c4a078']),
    red = '#7d2614',
    coal = '#241812',
    och = '#a8541c';
  fill(c, w, h, base);
  // стена: бугры со светом от костра снизу
  for (let i = 0; i < 26; i++) {
    const [x, y, R] = [r.float(0, w), r.float(0, h), r.float(60, 190)];
    dot(c, x, y, R, rad(c, x - R * 0.3, y + R * 0.3, 0, R, 'rgba(255,226,170,.26)', 'rgba(120,70,30,.1)', 'rgba(60,30,10,0)'));
    line(
      c,
      [
        [x - R * 0.7, y - R * 0.3],
        [x, y - R * 0.6],
        [x + R * 0.7, y - R * 0.25],
      ],
      'rgba(60,34,16,.13)',
      r.float(6, 20),
      true,
    );
  }
  tex(c, w, h, 'cloud', 1, 'overlay', 0.9);
  const crack = (x: number, y: number, a: number, n: number) => {
    const p: Pt[] = [[x, y]];
    for (let i = 0; i < n; i++) p.push([(x += Math.cos(a) * 34 + r.float(-9, 9)), (y += Math.sin(a) * 34 + r.float(-9, 9))]);
    line(
      c,
      p.map(([q, e]): Pt => [q + 2, e + 3]),
      'rgba(255,230,180,.4)',
      3,
    );
    line(c, p, 'rgba(40,20,8,.75)', 3.4);
    line(c, p, 'rgba(20,10,4,.8)', 1.4);
  };
  crack(w * r.float(0.55, 0.95), -10, 1.9, 9);
  crack(-10, h * r.float(0.35, 0.6), 0.3, 6);
  /** Человечек охрой: дуга туловища, руки — как получилось. */
  const man = (x: number, y: number, s: number, col: string, arms: 'up' | 'spear' | 'down' | 'sit' | 'vote' = 'down', flip = false) =>
    at(
      c,
      x,
      y,
      s,
      r.float(-0.05, 0.05),
      () => {
        const sit = arms === 'sit' || arms === 'vote';
        limb(
          c,
          [
            [0, -62],
            [-3, -40],
            [0, -24],
          ],
          [15, 12, 9],
          col,
        );
        dot(c, 1, -74, 8.5, col, 9.5);
        if (sit)
          limb(
            c,
            [
              [0, -26],
              [18, -24],
              [20, -2],
              [28, 0],
            ],
            [8, 7, 6, 4],
            col,
          );
        else {
          limb(
            c,
            [
              [0, -26],
              [-7, -12],
              [-12, 0],
            ],
            [8, 6, 4],
            col,
          );
          limb(
            c,
            [
              [0, -26],
              [9, -13],
              [10, 0],
            ],
            [8, 6, 4],
            col,
          );
        }
        const L: Record<typeof arms, [Pt[], Pt[]]> = {
          up: [
            [
              [0, -58],
              [-16, -70],
              [-20, -90],
            ],
            [
              [0, -58],
              [16, -70],
              [20, -90],
            ],
          ],
          spear: [
            [
              [0, -58],
              [-16, -52],
              [-22, -64],
            ],
            [
              [0, -58],
              [18, -60],
              [30, -56],
            ],
          ],
          down: [
            [
              [0, -58],
              [-13, -44],
              [-15, -28],
            ],
            [
              [0, -58],
              [13, -44],
              [17, -32],
            ],
          ],
          sit: [
            [
              [0, -58],
              [12, -44],
              [26, -42],
            ],
            [
              [0, -58],
              [10, -46],
              [22, -38],
            ],
          ],
          vote: [
            [
              [0, -58],
              [12, -44],
              [26, -42],
            ],
            [
              [0, -58],
              [7, -80],
              [6, -100],
            ],
          ],
        };
        for (const p of L[arms]) limb(c, p, [6, 5, 3.4], col);
        if (arms === 'spear') {
          line(
            c,
            [
              [-34, -70],
              [66, -52],
            ],
            col,
            2.4,
          );
          poly(c, [
            [64, -57],
            [78, -50],
            [63, -47],
          ]); // перо, а не копьё
          paint(c, col);
        }
      },
      flip,
    );
  const beast = (x: number, y: number, s: number, flip: boolean) =>
    at(
      c,
      x,
      y,
      s,
      0,
      () => {
        for (const [a, b] of [
          [-46, -2],
          [-36, 4],
          [28, -2],
          [38, 4],
        ] as const)
          limb(
            c,
            [
              [a, -34],
              [a + b, -16],
              [a + b * 1.6, 0],
            ],
            [13, 6, 4],
            coal,
          );
        smooth(c, [
          [-58, -44],
          [-50, -62],
          [-20, -66],
          [16, -88],
          [40, -78],
          [58, -62],
          [72, -44],
          [66, -30],
          [52, -32],
          [40, -24],
          [0, -26],
          [-44, -26],
        ]);
        paint(c, lin(c, 0, -88, 0, -22, coal, och));
        limb(
          c,
          [
            [52, -70],
            [66, -86],
            [60, -98],
          ],
          [6, 4, 1],
          coal,
        );
        limb(
          c,
          [
            [58, -66],
            [76, -78],
            [74, -92],
          ],
          [6, 4, 1],
          coal,
        );
        limb(
          c,
          [
            [-56, -54],
            [-70, -40],
            [-68, -22],
          ],
          [4, 3, 5],
          coal,
        );
        dot(c, 60, -53, 2.2, base);
        // входящий номер на боку
        for (let i = 0; i < 4; i++)
          line(
            c,
            [
              [-28 + i * 9, -56],
              [-28 + i * 9, -40],
            ],
            '#ecd9a8',
            2.6,
          );
        line(
          c,
          [
            [-34, -44],
            [6, -53],
          ],
          '#ecd9a8',
          2.6,
        );
      },
      flip,
    );
  const palm = (x: number, y: number, s: number, rot: number, neg: boolean) =>
    at(c, x, y, s, rot, () => {
      if (neg) {
        dot(c, 0, -8, 78, rad(c, 0, -8, 14, 78, al(red, 0.85), [0.6, al(red, 0.5)], [1, al(red, 0)]));
        for (let i = 0; i < 50; i++) dot(c, r.float(-70, 70), r.float(-80, 60), r.float(0.8, 2.8), al(red, 0.6));
      }
      const col = neg ? lit(base, 0.12) : al(red, 0.85);
      dot(c, 0, 12, 21, col, 24);
      for (const [a, L] of [
        [-0.42, 48],
        [-0.14, 58],
        [0.13, 56],
        [0.4, 45],
      ] as const)
        limb(
          c,
          [
            [Math.sin(a) * 14, 4],
            [Math.sin(a) * L * 0.7, -Math.cos(a) * L * 0.6],
            [Math.sin(a) * L, -Math.cos(a) * L],
          ],
          [12, 11, 8],
          col,
        );
      limb(
        c,
        [
          [-14, 18],
          [-32, 4],
          [-42, -10],
        ],
        [13, 11, 7],
        col,
      );
    });
  const light = (x: number, y: number, sun: boolean) => {
    if (sun) {
      const p: Pt[] = Array.from({ length: 34 }, (_, i): Pt => [x + Math.cos(i * 0.5) * i * 1.35, y + Math.sin(i * 0.5) * i * 1.35]);
      line(c, p, red, 6, true);
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * TAU;
        limb(
          c,
          [
            [x + Math.cos(a) * 56, y + Math.sin(a) * 56],
            [x + Math.cos(a) * r.float(76, 94), y + Math.sin(a) * r.float(76, 94)],
          ],
          [8, 3],
          red,
        );
      }
    } else {
      dot(c, x, y, 46, '#efdcae');
      dot(c, x + 22, y - 6, 40, lit(base, -0.28));
      for (let i = 0; i < 9; i++) dot(c, x + r.float(-110, 110), y + r.float(-60, 90), 4, '#efdcae');
    }
  };
  const tags = new Set<Tag>();
  let titles: string[];
  if (v === 'meeting') {
    tags.add('boss').add('sun');
    light(w * 0.2, h * 0.15, true);
    const y = h * 0.6;
    // председатель втрое больше: так тогда писали должность
    man(w * 0.5, y - 40, 3.1, red, 'up');
    at(c, w * 0.5, y - 40, 3.1, 0, () => {
      for (const s of [-1, 1]) {
        limb(
          c,
          [
            [s * 4, -82],
            [s * 16, -98],
            [s * 12, -116],
          ],
          [5, 4, 1.5],
          red,
        );
        limb(
          c,
          [
            [s * 14, -98],
            [s * 26, -104],
          ],
          [3.4, 1],
          red,
        );
      }
    });
    dot(c, w * 0.5, y + 30, 250, coal, 34);
    dot(c, w * 0.5, y + 22, 244, och, 27);
    for (let i = 0; i < 5; i++)
      at(c, w * (0.24 + i * 0.13), y + 20, 1, r.float(-0.2, 0.2), () => {
        c.fillStyle = '#ecd9a8';
        c.fillRect(-15, -8, 30, 17);
        for (let q = 0; q < 3; q++)
          line(
            c,
            [
              [-11, -4 + q * 4.4],
              [10, -4 + q * 4.4],
            ],
            coal,
            1.4,
          );
      });
    const seats: [number, number, number, boolean][] = [
      [0.09, 0, 1.4, false],
      [0.91, 0, 1.4, true],
      [0.2, 96, 1.7, false],
      [0.8, 96, 1.7, true],
      [0.38, 126, 1.8, false],
      [0.62, 126, 1.8, true],
    ];
    const no = r.int(2, 5);
    seats.forEach(([x, dy, s, f], i) => man(w * x, y + dy + 24, s, i === no ? red : dy ? coal : och, i === no ? 'sit' : 'vote', f));
    for (let i = 0; i < 3; i++) palm(w * (0.2 + i * 0.3), h * 0.93, 0.8, r.float(-0.3, 0.3), i % 2 === 0);
    beast(w * 0.83, h * 0.26, 1.15, true);
    titles = [
      'Первое совещание',
      'Голосование за огонь, один против',
      'Повестка: мамонт',
      'Протокол, нижний палеолит',
      'Председатель больше всех',
      'Решили собраться ещё раз',
    ];
  } else if (v === 'queue') {
    tags.add('queue').add('moon');
    light(w * 0.78, h * 0.13, false);
    // хвост вьётся к пещере, где выдают
    const N = 21;
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1),
        row = Math.floor(i / 7),
        k = (i % 7) / 6,
        x = w * (row % 2 ? 0.86 - k * 0.68 : 0.2 + k * 0.66);
      man(x, h * (0.46 + row * 0.19), 1.3 + t * 0.35, [och, red, coal][i % 3]!, i === 9 ? 'up' : 'down', row % 2 === 0);
    }
    smooth(c, [
      [w * 0.02, h * 0.46],
      [w * 0.03, h * 0.3],
      [w * 0.09, h * 0.27],
      [w * 0.15, h * 0.32],
      [w * 0.155, h * 0.46],
    ]);
    paint(c, coal);
    dot(c, w * 0.09, h * 0.37, 8, '#efdcae');
    beast(w * 0.42, h * 0.27, 1.5, true);
    palm(w * 0.12, h * 0.94, 0.75, -0.2, true);
    palm(w * 0.9, h * 0.94, 0.7, 0.2, false);
    titles = [
      'Очередь за мамонтом',
      'Вас здесь не стояло, эпоха камня',
      'Древнейший известный хвост',
      'Дают огонь, по одному в руки',
      'Последний из палеолита',
      'Перерыв до потепления',
    ];
  } else {
    tags.add('horse').add('sun');
    light(w * 0.78, h * 0.13, true);
    for (const [x, y, s, f] of [
      [0.42, 0.34, 2, false],
      [0.6, 0.56, 1.7, false],
      [0.32, 0.72, 1.6, false],
    ] as const)
      at(
        c,
        w * x,
        h * y,
        s,
        0,
        () => {
          horse(c, 'gallop', lin(c, 0, -112, 0, 0, s > 1.8 ? red : coal, och), coal);
          for (let i = 0; i < 7; i++) dot(c, r.float(-38, 26), r.float(-66, -48), 2.6, '#ecd9a8');
        },
        f,
      );
    man(w * 0.12, h * 0.52, 1.5, red, 'spear');
    man(w * 0.08, h * 0.84, 1.6, coal, 'spear');
    man(w * 0.78, h * 0.86, 1.7, red, 'up');
    // этот не охотится, он ведёт учёт
    at(c, w * 0.78, h * 0.86, 1.7, 0, () => {
      c.fillStyle = '#ecd9a8';
      c.fillRect(-12, -118, 26, 32);
      for (let q = 0; q < 5; q++)
        line(
          c,
          [
            [-8, -112 + q * 5],
            [10, -112 + q * 5],
          ],
          coal,
          1.4,
        );
    });
    palm(w * 0.88, h * 0.4, 0.8, 0.2, true);
    titles = [
      'Охота на входящих',
      'Кони уходят от учёта',
      'Отчёт об охоте, первый экземпляр',
      'Трое догоняют, один считает',
      'Копья сдать под роспись',
    ];
  }
  // краска осыпалась
  for (let i = 0; i < 150; i++)
    dot(c, r.float(0, w), r.float(0, h), r.float(1, 5), al(base, r.float(0.3, 0.8)), r.float(1, 3), r.float(0, 3));
  tex(c, w, h, 'grain', 1);
  tex(c, w, h, 'cracks', 0.3, 'source-over', 1.4);
  tex(c, w, h, 'cloud', 0.5, 'overlay', 0.5);
  vignette(c, w, h, 0.62, '24,10,2');
  return doc(r, titles, ['охра, уголь, известняк', 'наскальная роспись, 1-й экз.', 'пещера, охра, пальцы'], tags);
}

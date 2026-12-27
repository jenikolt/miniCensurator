// Чертёж бессмысленной машины.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { catWalk } from './animals.ts';
import { person, tractor } from './figures.ts';
import { TAU, al, at, doc, dot, ell, fill, line, paint, poly, smooth, tex, text, variant, vignette } from './kit.ts';
import type { Pt } from './kit.ts';

// ─────────── чертёж ───────────
export function blueprint(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      stamper: ['circles', 'handwriting'],
      wheel: ['circles', 'handwriting', 'cat'],
      tractor: ['circles', 'handwriting', 'tractor'],
      ladder: ['handwriting', 'stairs'],
    }),
    B = r.pick(['#1d4473', '#1a3d6b', '#234a78']),
    L = 'rgba(232,240,246,.92)',
    M = 'rgba(210,226,238,.5)',
    F = 'rgba(200,220,236,.16)';
  fill(c, w, h, B);
  tex(c, w, h, 'cloud', 0.7, 'overlay', 1.4);
  for (let x = 0; x <= w; x += 20)
    line(
      c,
      [
        [x, 0],
        [x, h],
      ],
      F,
      x % 100 ? 0.7 : 1.5,
    );
  for (let y = 0; y <= h; y += 20)
    line(
      c,
      [
        [0, y],
        [w, y],
      ],
      F,
      y % 100 ? 0.7 : 1.5,
    );
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const pen = (pts: Pt[], lw = 2.4, col = L) => line(c, pts, col, lw),
    box = (x: number, y: number, W: number, H: number, lw = 2.4) => {
      poly(c, [
        [x, y],
        [x + W, y],
        [x + W, y + H],
        [x, y + H],
      ]);
      paint(c, al(B, 0.75), L, lw);
    },
    hatch = (x: number, y: number, W: number, H: number, s = 9) => {
      c.save();
      c.beginPath();
      c.rect(x, y, W, H);
      c.clip();
      for (let i = -H; i < W; i += s)
        line(
          c,
          [
            [x + i, y + H],
            [x + i + H, y],
          ],
          M,
          1.2,
        );
      c.restore();
    },
    axis = (pts: Pt[]) => {
      c.setLineDash([18, 5, 3, 5]);
      line(c, pts, M, 1.3);
      c.setLineDash([]);
    };
  /** Шестерня с честными зубьями. */
  const gear = (x: number, y: number, R: number, n: number, rot = 0) => {
    const p: Pt[] = [];
    for (let i = 0; i < n; i++)
      for (const [q, k] of [
        [0, 0.9],
        [0.16, 1.04],
        [0.42, 1.04],
        [0.58, 0.9],
      ] as const) {
        const a = rot + ((i + q) / n) * TAU;
        p.push([x + Math.cos(a) * R * k, y + Math.sin(a) * R * k]);
      }
    poly(c, p);
    paint(c, al(B, 0.9), L, 2.6);
    for (const q of [0.76, 0.22]) {
      ell(c, x, y, R * q);
      paint(c, null, L, 1.8);
    }
    for (let i = 0; i < 5; i++) {
      ell(c, x + Math.cos((i / 5) * TAU + rot) * R * 0.49, y + Math.sin((i / 5) * TAU + rot) * R * 0.49, R * 0.15);
      paint(c, null, L, 1.6);
    }
    axis([
      [x - R * 1.25, y],
      [x + R * 1.25, y],
    ]);
    axis([
      [x, y - R * 1.25],
      [x, y + R * 1.25],
    ]);
  };
  const dim = (a: Pt, b: Pt, off: number, s: string) => {
    const vert = Math.abs(a[0] - b[0]) < 2,
      [p, q]: [Pt, Pt] = vert
        ? [
            [a[0] + off, a[1]],
            [b[0] + off, b[1]],
          ]
        : [
            [a[0], a[1] + off],
            [b[0], b[1] + off],
          ];
    pen([a, p], 1, M);
    pen([b, q], 1, M);
    pen([p, q], 1.5);
    for (const [e, k] of [
      [p, 1],
      [q, -1],
    ] as const) {
      poly(
        c,
        vert
          ? [
              [e[0], e[1]],
              [e[0] - 4, e[1] + 13 * k],
              [e[0] + 4, e[1] + 13 * k],
            ]
          : [
              [e[0], e[1]],
              [e[0] + 13 * k, e[1] - 4],
              [e[0] + 13 * k, e[1] + 4],
            ],
      );
      paint(c, L);
    }
    at(c, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 1, vert ? -Math.PI / 2 : 0, () => text(c, s, 0, -7, 'mono', 19, L));
  };
  let num = 0;
  const legend: string[] = [];
  const call = (from: Pt, to: Pt, s: string) => {
    pen([from, to], 1.4);
    dot(c, from[0], from[1], 3.4, L);
    ell(c, to[0], to[1], 17);
    paint(c, B, L, 2);
    text(c, String(++num), to[0], to[1] + 7, 'mono', 20, L);
    legend.push(s);
  };
  const belt = (x0: number, y0: number, r0: number, x1: number, y1: number, r1: number) => {
    const a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2;
    for (const s of [-1, 1])
      pen(
        [
          [x0 + Math.cos(a) * r0 * s, y0 + Math.sin(a) * r0 * s],
          [x1 + Math.cos(a) * r1 * s, y1 + Math.sin(a) * r1 * s],
        ],
        3.4,
      );
  };
  const page = (x: number, y: number, rot: number) =>
    at(c, x, y, 1, rot, () => {
      poly(c, [
        [-22, -28],
        [12, -28],
        [22, -18],
        [22, 28],
        [-22, 28],
      ]);
      paint(c, al('#e8f0f6', 0.14), L, 2);
      for (let i = 0; i < 5; i++)
        pen(
          [
            [-14, -14 + i * 8],
            [14, -14 + i * 8],
          ],
          1.4,
          M,
        );
    });
  const tags: Tag[] = ['handwriting'];
  let name: string, titles: string[];
  if (v === 'stamper' || v === 'wheel') {
    tags.push('circles');
    const g = 610;
    box(70, g, 580, 26);
    hatch(70, g + 26, 580, 18);
    // пресс
    box(420, 220, 150, 60);
    hatch(420, 220, 150, 60);
    for (const x of [430, 546]) box(x, 280, 14, g - 280);
    box(478, 280, 34, 130);
    pen(
      [
        [478, 320],
        [512, 332],
      ],
      1.6,
    );
    pen(
      [
        [478, 350],
        [512, 362],
      ],
      1.6,
    );
    pen(
      [
        [478, 380],
        [512, 392],
      ],
      1.6,
    );
    box(456, 410, 78, 34);
    poly(c, [
      [444, 444],
      [546, 444],
      [546, 470],
      [444, 470],
    ]);
    paint(c, al('#e8f0f6', 0.25), L, 3);
    text(c, 'НЕТ', 495, 465, 'osw', 22, L);
    // лента с бумагами
    for (const x of [130, 230, 330, 430, 530, 620]) {
      ell(c, x, 580, 20);
      paint(c, B, L, 2.4);
      dot(c, x, 580, 3, L);
    }
    pen(
      [
        [110, 558],
        [640, 558],
      ],
      3,
    );
    for (let i = 0; i < 4; i++)
      at(c, 160 + i * 96, 546, 1, 0, () => {
        poly(c, [
          [-26, -6],
          [26, -6],
          [30, 8],
          [-30, 8],
        ]);
        paint(c, al('#e8f0f6', 0.2), L, 1.8);
      });
    if (v === 'stamper') {
      name = r.pick(['АППАРАТ ОТКАЗНОЙ АО-1', 'МАШИНА МНЕНИЯ, ТИП «НЕТ»', 'ПЕЧАТНЫЙ СТАН СОМНЕНИЙ']);
      gear(190, 380, 92, 18);
      gear(328, 330, 58, 11, 0.14);
      belt(328, 330, 12, 495, 250, 12);
      // воронка для просьб
      poly(c, [
        [110, 150],
        [270, 150],
        [208, 226],
        [208, 272],
        [172, 272],
        [172, 226],
      ]);
      paint(c, al(B, 0.8), L, 2.8);
      page(166, 136, -0.3);
      page(216, 126, 0.25);
      pen(
        [
          [190, 272],
          [190, 288],
        ],
        2,
      );
      call([190, 180], [60, 190], 'приём просьб (без выхода)');
      call([190, 380], [60, 450], 'шестерня раздумья, холостая');
      call([495, 456], [640, 500], 'клеймо, единственное');
      call([495, 250], [640, 180], 'механизм сомнения (снят)');
      dim([110, 150], [270, 150], -76, 'одна душа');
      titles = [
        'Машина, которая говорит «нет»',
        'Автомат отказа, опытный образец',
        'Чертёж без кнопки «стоп»',
        'Механика решения',
        'Работает вхолостую, зато громко',
        'КПД уточняется',
      ];
    } else {
      tags.push('cat');
      name = r.pick(['ДВИГАТЕЛЬ КОТОВЫЙ КД-9', 'ПРИВОД ШЕРСТЯНОЙ', 'КОТОТУРБИНА, МОДЕЛЬ «ВАСЯ»']);
      const [X, Y, R] = [218, 350, 148];
      for (const q of [R, R - 12]) {
        ell(c, X, Y, q);
        paint(c, null, L, 3);
      }
      for (let i = 0; i < 30; i++) {
        const a = (i / 30) * TAU;
        pen(
          [
            [X + Math.cos(a) * (R - 12), Y + Math.sin(a) * (R - 12)],
            [X + Math.cos(a) * R, Y + Math.sin(a) * R],
          ],
          1.6,
        );
      }
      pen(
        [
          [X - 90, g],
          [X, Y],
          [X + 90, g],
        ],
        6,
      );
      at(c, X - 6, Y + R - 16, 1.62, -0.05, () => catWalk(c, al('#e8f0f6', 0.95), B));
      // приманка: стимул не выдавать
      pen(
        [
          [X + 104, Y - 180],
          [X + 104, Y - 40],
        ],
        1.6,
      );
      at(c, X + 104, Y - 24, 0.42, 1.2, () => {
        smooth(c, [
          [50, 0],
          [0, -26],
          [-50, -6],
          [-80, -26],
          [-76, 0],
          [-80, 26],
          [-50, 6],
          [0, 26],
        ]);
        paint(c, al('#e8f0f6', 0.3), L, 5);
      });
      belt(X, Y, 14, 495, 250, 14);
      gear(392, 480, 40, 9);
      call([X - 60, Y + 90], [62, 520], 'кот, 1 шт., 0,2 л. с.');
      call([X + 104, Y - 24], [390, 130], 'стимул (не выдавать)');
      call([495, 456], [640, 500], 'пресс для бумаг');
      call([X - 130, Y - 70], [62, 190], 'колесо служебное');
      dim([X - R, Y], [X + R, Y], -205, 'Ø 9 жизней');
      titles = [
        'Двигатель на коте',
        'Вечный кот первого рода',
        'Привод шерстяной, чертёж',
        'Мощность: одно «мяу»',
        'Кот бежит, показатели стоят',
        'Схема эксплуатации Васи',
      ];
    }
  } else if (v === 'tractor') {
    tags.push('tractor', 'circles');
    name = r.pick(['ТРАКТОР КАБИНЕТНЫЙ ТК-3', 'ТРАКТОР ДЛЯ СОВЕЩАНИЙ', 'ТРАКТОР, ВИД НА ПЕНСИЮ']);
    // контурный трактор по осям
    const [X, Y] = [232, 566];
    box(X - 90, 190, 210, 200, 3);
    box(X - 70, 212, 170, 96, 2);
    box(X + 120, 310, 300, 132, 3);
    for (let i = 0; i < 7; i++) box(X + 168 + i * 30, 336, 16, 74, 1.8);
    box(X + 330, 180, 24, 130, 2.6);
    for (let i = 0; i < 5; i++) {
      ell(c, X + 350 + i * 13, 156 - i * 13, 9 + i * 4);
      paint(c, null, M, 1.8);
    }
    pen(
      [
        [X - 90, 390],
        [X + 120, 442],
      ],
      3,
    );
    gear(X, Y - 130, 128, 26);
    gear(X + 350, Y - 82, 80, 18);
    // в кабине стол, графин и председатель
    c.save();
    c.beginPath();
    c.rect(X - 70, 212, 170, 178);
    c.clip();
    at(c, X - 20, 400, 1.5, 0, () => person(c, { coat: '#9db6cc', dark: '#14304f', skin: '#dfe9f1', hat: 4 }));
    c.restore();
    box(X + 22, 330, 90, 10);
    pen(
      [
        [X + 60, 330],
        [X + 56, 296],
        [X + 64, 280],
        [X + 72, 296],
        [X + 68, 330],
      ],
      2,
    );
    call([X + 60, 300], [X + 250, 220], 'графин ведущий');
    call([X - 20, 262], [62, 150], 'председатель (съёмный)');
    call([X + 230, 370], [540, 230], 'двигатель прогресса, макет');
    call([X, Y - 130], [62, 590], 'колесо обсуждения');
    dim([X - 90, 190], [X + 120, 190], -58, '3 оклада');
    dim([X + 420, 310], [X + 420, 442], 34, '1 мнение');
    pen(
      [
        [60, 566],
        [660, 566],
      ],
      3,
    );
    hatch(60, 566, 600, 16);
    titles = [
      'Трактор для совещаний',
      'Пашет только вопросы',
      'Кабинет на ходу, стоит',
      'Чертёж на бездорожье',
      'Председатель в разрезе',
      'Техника решения вопросов',
    ];
  } else {
    tags.push('stairs');
    name = r.pick(['ЛЕСТНИЦА ДЛЯ СПУСКА ВВЕРХ', 'ЛЕСТНИЦА КАРЬЕРНАЯ, ТИП 0', 'ТРАП В НИКУДА, РАЗБОРНЫЙ']);
    const n = 9,
      [x0, y0, S, T] = [90, 590, 50, 42];
    const p: Pt[] = [[x0, y0]];
    for (let i = 0; i < n; i++) p.push([x0 + i * S, y0 - (i + 1) * T], [x0 + (i + 1) * S, y0 - (i + 1) * T]);
    poly(c, [...p, [x0 + n * S, y0]]);
    paint(c, al(B, 0.6), L, 3.4);
    c.save();
    poly(c, [...p, [x0 + n * S, y0]]);
    c.clip();
    for (let i = -20; i < 40; i++)
      line(
        c,
        [
          [i * 22, h],
          [i * 22 + 600, 0],
        ],
        M,
        1,
      );
    c.restore();
    // перила и дверь в стену
    for (let i = 0; i <= n; i += 2)
      pen(
        [
          [x0 + i * S + 20, y0 - Math.min(n, i + 1) * T],
          [x0 + i * S + 20, y0 - Math.min(n, i + 1) * T - 74],
        ],
        2,
      );
    pen(
      [
        [x0 + 20, y0 - T - 74],
        [x0 + n * S + 10, y0 - n * T - 74],
      ],
      4,
    );
    box(x0 + n * S - 4, y0 - n * T - 120, 74, 120, 3);
    hatch(x0 + n * S - 4, y0 - n * T - 120, 74, 120, 11);
    [1, 4, 7].forEach((i, q) =>
      at(
        c,
        x0 + i * S + 26,
        y0 - (i + 1) * T,
        1.12,
        0,
        () => person(c, { coat: '#a8c0d4', dark: '#14304f', skin: '#dfe9f1', hat: q, bag: 1 }),
        q === 1,
      ),
    );
    call([x0 + n * S + 30, y0 - n * T - 50], [655, 80], 'дверь (кирпич)');
    call([x0 + 4 * S + 24, y0 - 5 * T - 60], [200, 190], 'гражданин возвращается');
    call([x0 + 2 * S, y0 - 40], [62, 640], 'основание не найдено');
    call([x0 + 6 * S, y0 - 7 * T], [420, 130], 'ступень скользкая, плановая');
    dim([x0, y0], [x0 + n * S, y0], 44, '20 лет беспорочной службы');
    dim([x0 + n * S + 70, y0], [x0 + n * S + 70, y0 - n * T], 34, 'потолок');
    titles = [
      'Лестница для спуска вверх',
      'Карьера, вид сбоку',
      'Ступени в кирпич',
      'Подъём по чертежу',
      'Проход к закрытой двери',
      'Путь наверх, масштаб 1:1000',
    ];
  }
  // спецификация и штамп
  const y = h - 212;
  c.strokeStyle = L;
  c.lineWidth = 3;
  c.strokeRect(22, 22, w - 44, h - 44);
  c.lineWidth = 2;
  box(22, y, w - 44, 190, 3);
  pen(
    [
      [w * 0.56, y],
      [w * 0.56, h - 22],
    ],
    2,
  );
  legend.forEach((s, i) => text(c, `${i + 1}. ${s}`, 40, y + 40 + i * 41, 'hand', 29, L, w * 0.56 - 50, 'left'));
  pen(
    [
      [w * 0.56, y + 66],
      [w - 22, y + 66],
    ],
    2,
  );
  pen(
    [
      [w * 0.56, y + 128],
      [w - 22, y + 128],
    ],
    2,
  );
  text(c, name, w * 0.765, y + 44, 'osw', 27, L, w * 0.37);
  text(c, r.pick(['масштаб: по настроению', 'масштаб 1 : нельзя', 'масштаб: на глаз']), w * 0.765, y + 104, 'mono', 19, L, w * 0.37);
  text(
    c,
    r.pick(['не строить', 'проверил, не понял', 'утвердить нельзя, красиво', 'переделать так же']),
    w * 0.765,
    y + 168,
    'hand',
    34,
    '#f3b9a4',
    w * 0.35,
  );
  // загибы и пятна синьки
  for (const q of [0.33, 0.66]) {
    line(
      c,
      [
        [0, h * q],
        [w, h * q + 2],
      ],
      'rgba(255,255,255,.14)',
      3,
    );
    line(
      c,
      [
        [0, h * q + 3],
        [w, h * q + 5],
      ],
      'rgba(0,10,30,.25)',
      2,
    );
  }
  tex(c, w, h, 'grain', 0.55);
  tex(c, w, h, 'fibre', 0.16);
  vignette(c, w, h, 0.3, '5,14,34');
  return doc(r, titles, ['чертёж, синька', 'синька, рейсфедер, упорство', 'проект, лист 1 из 1'], tags);
}

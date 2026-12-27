// Лист рукописи с улиткой на полях.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { COATS, catSit, fish, horse } from './animals.ts';
import { maria, person } from './figures.ts';
import { TAU, at, doc, dot, ell, fill, limb, lin, line, lit, paint, poly, rad, sheet, smooth, tex, text, variant } from './kit.ts';
import type { Pt } from './kit.ts';

// ─────────── рукопись ───────────
function snail(c: Ctx, col = '#c98a3a', ink = '#2c1a10'): void {
  smooth(c, [
    [-58, 0],
    [-30, -10],
    [20, -12],
    [40, -34],
    [52, -48],
    [62, -42],
    [58, -22],
    [44, -2],
    [10, 2],
  ]);
  paint(c, '#d9c08a', ink, 2.2);
  for (const [x, y] of [
    [54, -70],
    [68, -66],
  ] as const) {
    line(
      c,
      [
        [56, -46],
        [x, y],
      ],
      ink,
      2.4,
    );
    dot(c, x, y, 3.2, ink);
  }
  ell(c, -4, -32, 36, 32);
  paint(c, rad(c, -14, -44, 3, 44, lit(col, 0.5), col, lit(col, -0.4)), ink, 2.4);
  line(
    c,
    Array.from({ length: 26 }, (_, i): Pt => [-4 + Math.cos(i * 0.55) * i * 1.25, -32 + Math.sin(i * 0.55) * i * 1.12]),
    ink,
    2.4,
    true,
  );
  dot(c, 59, -36, 1.8, ink);
  line(
    c,
    [
      [56, -30],
      [62, -29],
    ],
    ink,
    1.6,
  );
}
export function miniature(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { snail: ['horse', 'tree'], king: ['boss', 'queue'], cats: ['cat', 'moon'], whale: ['fish'] }),
    ink = '#2c1a10',
    B = '#23508c',
    R = '#b3281e',
    G = '#d3a436',
    V = '#3f6e4a';
  sheet(c, w, h, r, '#ead9b0', 0.9);
  const gold = (x: number, y: number, W: number, H: number) => {
    c.fillStyle = lin(c, x, y, x + W, y + H, '#f2d680', '#c08d26', '#ecc964', '#a87418');
    c.fillRect(x, y, W, H);
  };
  // клеймо
  const [px, py, pw, ph] = [150, 58, 508, 420];
  gold(px - 12, py - 12, pw + 24, ph + 24);
  c.strokeStyle = ink;
  c.lineWidth = 2;
  c.strokeRect(px - 12, py - 12, pw + 24, ph + 24);
  c.save();
  c.beginPath();
  c.rect(px, py, pw, ph);
  c.clip();
  c.translate(px, py);
  // фон в косую клетку
  fill(c, pw, ph, v === 'king' ? '#9c241c' : v === 'whale' ? '#d9c48a' : '#1f447c');
  for (let i = -14; i < 26; i++)
    for (const s of [-1, 1])
      line(
        c,
        [
          [i * 32, 0],
          [i * 32 + s * ph, ph],
        ],
        v === 'whale' ? 'rgba(160,110,40,.3)' : 'rgba(240,210,120,.4)',
        1.2,
      );
  for (let y = 0; y < 14; y++) for (let x = 0; x < 17; x++) dot(c, x * 32, y * 32, 2.4, G);
  const lawn = (y: number) => {
    smooth(c, [
      [-20, y + 14],
      [pw * 0.3, y - 6],
      [pw * 0.7, y + 8],
      [pw + 20, y - 4],
      [pw + 20, ph + 30],
      [-20, ph + 30],
    ]);
    paint(c, V, ink, 2.4);
    for (let i = 0; i < 34; i++) {
      const [x, q] = [r.float(8, pw - 8), r.float(y + 18, ph - 6)];
      line(
        c,
        [
          [x, q],
          [x - 3, q - 8],
        ],
        '#8fb06a',
        1.6,
      );
      if (i % 3 === 0) dot(c, x, q - 10, 3.6, r.pick(['#f0e0b0', '#d9482c', '#e8b83c']));
    }
  };
  const bush = (x: number, y: number, s: number) => {
    limb(
      c,
      [
        [x, y],
        [x + 3, y - 46 * s],
        [x, y - 80 * s],
      ],
      [12 * s, 8 * s, 5 * s],
      '#6b4526',
    );
    for (const [a, b] of [
      [0, -112],
      [-26, -86],
      [26, -86],
    ] as const) {
      ell(c, x + a * s, y + b * s, 30 * s, 26 * s);
      paint(c, '#4f8a4e', ink, 2);
      for (let i = 0; i < 9; i++)
        dot(c, x + a * s + r.float(-20, 20) * s, y + b * s + r.float(-16, 16) * s, 3, i % 3 ? '#8fbc6a' : '#d9482c');
    }
  };
  const letters: Record<typeof v, [string, string[]]> = {
    snail: [
      'У',
      [
        'литка же стояла насмерть,',
        'и рыцарь трижды просил её',
        'посторониться по-хорошему.',
        'На третий день оба признали',
        'ничью и подали жалобы.',
      ],
    ],
    king: [
      'П',
      [
        'овелел правитель считать',
        'недовольных. Считали долго.',
        'Счетовод спросил, писать ли',
        'себя. Правитель задумался,',
        'и летопись тут прервана.',
      ],
    ],
    cats: [
      'И',
      [
        'был созван совет котов, дабы',
        'решить судьбу мыши. Говорили',
        'до луны. Мышь вела протокол',
        'и вписала себе помилование.',
        'Коты подписали не читая.',
      ],
    ],
    whale: [
      'П',
      [
        'ристали к острову, поставили',
        'на нём приказную избу. Остров',
        'чихнул. Составлен акт о том,',
        'что остров без уважения,',
        'а изба была казённая.',
      ],
    ],
  };
  const tags: Tag[] = [];
  let titles: string[];
  if (v === 'snail') {
    tags.push('horse', 'tree');
    lawn(ph * 0.72);
    bush(pw * 0.08, ph * 0.78, 1);
    bush(pw * 0.62, ph * 0.74, 0.7);
    at(c, pw * 0.41, ph * 0.94, 1.85, 0, () => {
      horse(c, 'rear', '#e9e0cc', '#a8987c', '#fff8e8');
      // всадник
      at(c, -60, -82, 0.74, -0.1, () => {
        limb(
          c,
          [
            [0, 10],
            [14, 30],
            [10, 52],
          ],
          [14, 11, 9],
          '#8d959c',
        );
        smooth(c, [
          [-14, -38],
          [12, -38],
          [15, 10],
          [-15, 12],
        ]);
        paint(c, R, ink, 2.4);
        ell(c, 0, -52, 13, 15);
        paint(c, '#b9c0c4', ink, 2.4);
        line(
          c,
          [
            [1, -54],
            [13, -54],
          ],
          ink,
          4,
        );
        limb(
          c,
          [
            [-4, -66],
            [-18, -84],
            [-34, -76],
          ],
          [6, 9, 2],
          B,
        );
        line(
          c,
          [
            [-34, -6],
            [96, -30],
          ],
          ink,
          5,
        );
        line(
          c,
          [
            [-34, -6],
            [96, -30],
          ],
          '#d9b04a',
          2.6,
        );
        limb(
          c,
          [
            [4, -30],
            [18, -20],
            [24, -14],
          ],
          [11, 10, 8],
          '#8d959c',
        );
      });
    });
    at(c, pw * 0.82, ph * 0.94, 1.6, 0, () => snail(c), true);
    titles = [
      'Улитка держит оборону',
      'Рыцарь просит уступить дорогу',
      'Битва, скорость не указана',
      'Ничья при свидетелях',
      'Поход отложен до дождя',
      'Противник недооценён',
    ];
  } else if (v === 'king') {
    tags.push('boss', 'queue');
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 3; j++) {
        c.fillStyle = (i + j) % 2 ? '#e6d6a8' : '#3a4a6a';
        c.fillRect(i * 57, ph * 0.8 + j * 30, 57, 30);
      }
    // трон
    c.fillStyle = lin(c, 40, 0, 190, 0, '#e6c05a', '#a87418');
    c.fillRect(42, ph * 0.2, 150, ph * 0.64);
    c.strokeStyle = ink;
    c.lineWidth = 2.4;
    c.strokeRect(42, ph * 0.2, 150, ph * 0.64);
    for (const x of [42, 192]) dot(c, x, ph * 0.19, 13, G);
    at(c, 117, ph * 0.86, 2.75, 0, () => {
      smooth(c, [
        [-22, -72],
        [0, -80],
        [22, -72],
        [30, -30],
        [34, -2],
        [-34, -2],
        [-30, -30],
      ]);
      paint(c, B, ink, 1.6);
      for (let i = 0; i < 9; i++) dot(c, -26 + i * 6.5, -5, 3.6, '#f4ecd6');
      limb(
        c,
        [
          [0, -76],
          [0, -40],
          [0, -4],
        ],
        [12, 11, 15],
        '#f4ecd6',
      );
      for (let i = 0; i < 6; i++) dot(c, r.float(-3, 3), -68 + i * 11, 1.3, ink);
      ell(c, 0, -92, 13.5, 15);
      paint(c, '#ecc9a0', ink, 1.4);
      for (const s of [-1, 1]) {
        dot(c, s * 5, -94, 1.5, ink);
        line(
          c,
          [
            [s * 2, -98],
            [s * 9, -100],
          ],
          ink,
          1.6,
        );
        limb(
          c,
          [
            [s * 20, -66],
            [s * 31, -52],
            [s * 25, -40],
          ],
          [10, 9, 6],
          B,
        );
      }
      line(
        c,
        [
          [-4, -83],
          [0, -85],
          [4, -83],
        ],
        R,
        1.6,
        true,
      );
      limb(
        c,
        [
          [0, -88],
          [-9, -84],
          [-3, -72],
          [0, -62],
          [3, -72],
          [9, -84],
          [0, -88],
        ],
        [2, 5, 8, 2, 8, 5, 2],
        '#8a6a4a',
      );
      poly(c, [
        [-14, -103],
        [-16, -119],
        [-7, -110],
        [0, -122],
        [7, -110],
        [16, -119],
        [14, -103],
      ]);
      paint(c, G, ink, 1.4);
      // держава и печать
      dot(c, -27, -38, 6.4, G);
      line(
        c,
        [
          [26, -34],
          [28, -58],
        ],
        '#8a5a30',
        4,
      );
      dot(c, 28, -60, 5.4, R);
    });
    for (let i = 0; i < 5; i++)
      at(c, pw * (0.52 + i * 0.105), ph * 0.95, 1.55 - i * 0.02, i === 0 ? 0.22 : 0, () =>
        person(c, {
          coat: [V, '#c98a2c', B, '#7a3a5a', '#e6d6a8'][i]!,
          dark: ink,
          skin: '#ecc9a0',
          hat: [4, 2, 1, 2, 4][i]!,
          bag: i % 2 ? 2 : 0,
        }),
      );
    titles = [
      'Правитель считает недовольных',
      'Челобитная по записи',
      'Приём ведёт король, перерыв вечен',
      'Очередь к престолу',
      'Высочайший отказ',
      'Просили шепнуть, записали',
    ];
  } else if (v === 'cats') {
    tags.push('cat', 'moon');
    dot(c, pw * 0.78, ph * 0.2, 44, '#f4e8b8');
    maria(c, pw * 0.78, ph * 0.2, 44);
    lawn(ph * 0.74);
    c.fillStyle = '#8a5a30';
    c.fillRect(pw * 0.16, ph * 0.7, pw * 0.68, 24);
    c.strokeRect(pw * 0.16, ph * 0.7, pw * 0.68, 24);
    [0.2, 0.5, 0.8].forEach((x, i) =>
      at(c, pw * x, ph * 0.72, i === 1 ? 2.35 : 1.8, 0, () => {
        catSit(c, COATS[[0, 3, 1][i]!]!, 0.7 + i * 0.1);
        if (i === 1) {
          poly(c, [
            [-17, -96],
            [-19, -112],
            [-8, -103],
            [0, -116],
            [8, -103],
            [19, -112],
            [17, -96],
          ]);
          paint(c, G, ink, 1.4);
        } else {
          smooth(c, [
            [-14, -92],
            [0, -98],
            [14, -92],
            [10, -102],
            [0, -108],
            [-10, -102],
          ]);
          paint(c, R, ink, 1.4);
        }
      }),
    );
    c.fillStyle = '#a87040';
    c.fillRect(pw * 0.14, ph * 0.72, pw * 0.72, 30);
    c.strokeRect(pw * 0.14, ph * 0.72, pw * 0.72, 30);
    // мышь ведёт протокол
    at(c, pw * 0.5, ph * 0.93, 1.5, 0, () => {
      smooth(c, [
        [-16, 0],
        [-14, -22],
        [0, -34],
        [10, -24],
        [12, 0],
      ]);
      paint(c, '#a89a8a', ink, 1.4);
      for (const s of [-6, 8]) {
        ell(c, s, -42, 7);
        paint(c, '#d9b0a4', ink, 1.3);
      }
      smooth(c, [
        [-10, -34],
        [4, -42],
        [22, -28],
        [4, -24],
      ]);
      paint(c, '#a89a8a', ink, 1.3);
      dot(c, 8, -33, 1.6, ink);
      c.fillStyle = '#f6eed4';
      c.fillRect(16, -22, 24, 20);
      line(
        c,
        [
          [18, -6],
          [36, -40],
        ],
        ink,
        1.8,
      );
    });
    titles = [
      'Совет котов, дело о мыши',
      'Мышь ведёт протокол',
      'Коллегия при луне',
      'Трое судят, одна пишет',
      'Приговор обжалован сыром',
      'Кворум с хвостами',
    ];
  } else {
    tags.push('fish');
    c.fillStyle = '#2f6a8a';
    c.fillRect(0, ph * 0.52, pw, ph);
    at(c, pw * 0.5, ph * 0.7, 2.35, 0, () => fish(c, { col: '#8aa8a0', dark: '#3a5a5a', belly: '#e9e0c0', ink, sad: false }));
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 12; x++)
        if (y > 2 || x < 1 || x > 10) {
          c.beginPath();
          c.arc(x * 48 + (y % 2) * 24, ph * 0.62 + y * 28, 24, Math.PI, TAU);
          paint(c, null, 'rgba(236,240,226,.75)', 3);
        }
    // контора на спине
    at(c, pw * 0.44, ph * 0.56, 1, -0.04, () => {
      c.fillStyle = '#e6d6a8';
      c.fillRect(-44, -76, 88, 78);
      c.strokeStyle = ink;
      c.lineWidth = 2.4;
      c.strokeRect(-44, -76, 88, 78);
      poly(c, [
        [-58, -74],
        [0, -128],
        [58, -74],
      ]);
      paint(c, R, ink, 2.4);
      c.fillStyle = ink;
      c.fillRect(-12, -40, 24, 42);
      for (const x of [-32, 18]) c.fillRect(x, -58, 14, 16);
      line(
        c,
        [
          [0, -128],
          [0, -166],
        ],
        ink,
        3,
      );
      poly(c, [
        [0, -166],
        [44, -156],
        [0, -144],
      ]);
      paint(c, B, ink, 1.6);
      text(c, 'ПРИКАЗ', 0, -80, 'bold', 15, '#f6e8c0');
    });
    at(c, pw * 0.72, ph * 0.52, 0.85, 0.05, () => person(c, { coat: V, dark: ink, skin: '#ecc9a0', hat: 1, bag: 1 }));
    for (const [x, k] of [
      [0.9, 1],
      [0.94, -1],
      [0.92, 0],
    ] as const)
      limb(
        c,
        [
          [pw * 0.92, ph * 0.5],
          [pw * x + k * 10, ph * 0.36],
          [pw * x + k * 34, ph * 0.3],
        ],
        [5, 7, 3],
        '#ecf0e2',
      );
    titles = [
      'Остров чихнул',
      'Контора на рыбе',
      'Открыта новая земля, недовольна',
      'Прописка временная, плавучая',
      'Рыба терпит учреждение',
      'Берег просил не беспокоить',
    ];
  }
  c.restore();
  c.strokeStyle = ink;
  c.lineWidth = 2;
  c.strokeRect(px, py, pw, ph);
  // буквица и текст
  const [cap, rows] = letters[v],
    ty = 520;
  gold(px - 12, ty, 128, 128);
  c.fillStyle = r.pick([B, R]);
  c.fillRect(px - 4, ty + 8, 112, 112);
  c.strokeRect(px - 12, ty, 128, 128);
  for (let i = 0; i < 4; i++)
    at(c, px + 52, ty + 64, 1, (i * Math.PI) / 2 + 0.78, () => {
      line(
        c,
        [
          [20, 0],
          [40, -14],
          [58, 2],
          [46, 12],
        ],
        '#f0d890',
        2.4,
        true,
      );
      dot(c, 46, 12, 4, '#f0d890');
    });
  text(c, cap, px + 52, ty + 104, 'bold', 124, '#f7ecc6');
  text(c, cap, px + 50, ty + 102, 'bold', 124, 'rgba(240,206,110,.8)');
  rows.forEach((s, i) => {
    const y = ty + 40 + i * 47,
      x = i < 3 ? px + 134 : px - 8;
    line(
      c,
      [
        [x, y + 10],
        [px + pw + 8, y + 10],
      ],
      'rgba(150,90,50,.35)',
      1,
    );
    text(c, s, x, y, 'bold', 33, i === 0 ? R : ink, px + pw - x + 6, 'left');
  });
  // поля: лоза и её жители
  const vine: Pt[] = [
    [70, h - 90],
    [46, 700],
    [96, 560],
    [44, 420],
    [92, 280],
    [46, 150],
    [86, 50],
  ];
  line(c, vine, V, 7, true);
  line(
    c,
    [
      [70, h - 90],
      [180, h - 56],
      [320, h - 96],
      [470, h - 54],
      [640, h - 88],
    ],
    V,
    7,
    true,
  );
  const bud = (x: number, y: number, i: number) => {
    for (let j = 0; j < 5; j++) dot(c, x + Math.cos(j * 1.256) * 10, y + Math.sin(j * 1.256) * 10, 8, [R, B, '#d98a2c'][i % 3]!);
    dot(c, x, y, 6, G);
  };
  for (let i = 0; i < 13; i++) {
    const y = 60 + i * 60,
      s = i % 2 ? 1 : -1;
    at(c, 70, y, 1, s * 0.6, () => {
      smooth(c, [
        [0, 0],
        [s * 16, -12],
        [s * 36, 0],
        [s * 16, 10],
      ]);
      paint(c, i % 3 ? '#5f9a5a' : G, ink, 1.4);
    });
    if (i % 3 === 1) bud(70 + s * 26, y + 22, i);
  }
  for (let i = 0; i < 6; i++) bud(210 + i * 82, h - 74 + (i % 2) * 20, i + 1);
  at(c, 604, h - 92, 0.85, 0, () => snail(c, r.pick([R, B, '#c98a3a'])), r.chance(0.5));
  // заяц с печатью
  at(c, 78, h - 116, 1, 0, () => {
    smooth(c, [
      [-22, 0],
      [-24, -28],
      [-6, -46],
      [14, -38],
      [18, 0],
    ]);
    paint(c, '#c9b08a', ink, 2);
    for (const s of [-1, 1])
      limb(
        c,
        [
          [2 + s * 4, -62],
          [2 + s * 9, -84],
          [2 + s * 7, -100],
        ],
        [7, 9, 3],
        '#c9b08a',
      );
    ell(c, 4, -56, 14, 12);
    paint(c, '#c9b08a', ink, 2);
    dot(c, 9, -58, 2, ink);
    limb(
      c,
      [
        [10, -36],
        [26, -40],
        [32, -52],
      ],
      [7, 6, 5],
      '#c9b08a',
    );
    line(
      c,
      [
        [33, -50],
        [33, -66],
      ],
      '#8a5a30',
      6,
    );
    dot(c, 33, -68, 6, R);
  });
  text(c, 'сей заяц лишний', 128, h - 116, 'hand', 22, '#8e2a1e', 150, 'left');
  tex(c, w, h, 'cracks', 0.2, 'source-over', 1.2);
  tex(c, w, h, 'grain', 0.45);
  return doc(r, titles, ['рукопись, пергамен, киноварь', 'темпера, золото, пергамен', 'лист из летописи, поля заселены'], tags);
}

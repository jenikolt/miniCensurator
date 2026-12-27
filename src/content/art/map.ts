// Карта выдуманной страны.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { fish } from './animals.ts';
import {
  TAU,
  al,
  at,
  doc,
  dot,
  ell,
  jit,
  limb,
  lin,
  line,
  noise,
  paint,
  poly,
  rad,
  sheet,
  smooth,
  tex,
  text,
  variant,
  vignette,
} from './kit.ts';
import type { Pt } from './kit.ts';

// ─────────── карта ───────────
export function map(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      cat: ['handwriting', 'tree', 'fish', 'cat'],
      blot: ['handwriting', 'tree', 'fish'],
      boot: ['handwriting', 'tree', 'fish'],
    }),
    K = '#3a2616',
    f = noise(r),
    SC = 0.9, // страна поменьше, море побольше
    [cx, cy] = [w * (v === 'cat' ? 0.48 : 0.5), h * 0.5];
  sheet(c, w, h, r, '#e6d3a4', 0.9);
  c.fillStyle = 'rgba(110,150,140,.32)';
  c.fillRect(0, 0, w, h);
  // берег: у страны своё лицо
  const raw: Pt[] = {
    cat: [
      [0, -250],
      [40, -246],
      [92, -330],
      [112, -210],
      [128, -140],
      [96, -76],
      [150, 20],
      [176, 130],
      [174, 214],
      [236, 196],
      [262, 120],
      [246, 40],
      [286, 20],
      [310, 130],
      [262, 246],
      [160, 270],
      [0, 276],
      [-170, 268],
      [-184, 130],
      [-154, 20],
      [-98, -76],
      [-128, -140],
      [-112, -210],
      [-92, -330],
      [-40, -246],
    ],
    blot: [
      [0, -300],
      [90, -270],
      [160, -290],
      [220, -190],
      [190, -90],
      [250, 0],
      [230, 110],
      [150, 150],
      [170, 250],
      [60, 290],
      [-20, 230],
      [-120, 280],
      [-220, 210],
      [-190, 100],
      [-250, 20],
      [-210, -110],
      [-240, -200],
      [-130, -250],
    ],
    boot: [
      [-120, -310],
      [70, -320],
      [90, -200],
      [70, -60],
      [100, 40],
      [230, 90],
      [260, 180],
      [220, 240],
      [60, 230],
      [20, 250],
      [-140, 240],
      [-170, 100],
      [-130, -40],
      [-150, -180],
    ],
  }[v] as Pt[];
  const coast: Pt[] = [];
  raw.forEach((a, i) => {
    const b = raw[(i + 1) % raw.length]!,
      n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 13));
    for (let j = 0; j < n; j++) {
      const x = a[0] + ((b[0] - a[0]) * j) / n,
        y = a[1] + ((b[1] - a[1]) * j) / n;
      coast.push([cx + x * SC + (f(x / 21 + 9, y / 21) - 0.5) * 26, cy + y * SC + (f(x / 21, y / 21 + 9) - 0.5) * 26]);
    }
  });
  for (let i = 5; i > 0; i--) {
    poly(c, coast);
    c.lineJoin = 'round';
    paint(c, null, `rgba(50,90,96,${0.09 + (5 - i) * 0.05})`, i * 13);
    paint(c, null, '#e6d3a433', i * 13 - 4);
  }
  poly(c, coast);
  paint(c, '#ecdcae', K, 3.4);
  c.save();
  c.clip();
  // губернии подкрашены по-старинному
  for (const [x, y, col] of [
    [-90, -160, '#d98a6a'],
    [110, -60, '#a8b86a'],
    [-110, 90, '#e0b84a'],
    [120, 180, '#8aa8a0'],
    [30, 40, '#c99ab0'],
  ] as const)
    dot(c, cx + x, cy + y, 175, rad(c, cx + x, cy + y, 20, 175, al(col, 0.62), al(col, 0)));
  const border = (pts: Pt[]) => {
    c.setLineDash([9, 6, 2, 6]);
    line(
      c,
      pts.map(([x, y]): Pt => [cx + x + (f(x / 30, y / 30) - 0.5) * 40, cy + y]),
      '#a8321f',
      2.4,
      true,
    );
    c.setLineDash([]);
  };
  border([
    [-300, -20],
    [-120, 10],
    [-10, -30],
    [120, 0],
    [320, -40],
  ]);
  border([
    [-10, -30],
    [10, 90],
    [-20, 190],
    [0, 320],
  ]);
  // река петляет вокруг управления
  const river: Pt[] = Array.from({ length: 13 }, (_, i): Pt => [cx - 60 + Math.sin(i * 0.95) * 46 + i * 5, cy - 200 + i * 38]);
  line(c, river, '#4a7f8a', 7, true);
  line(c, river, '#8fb8b8', 3, true);
  c.restore();
  const ink = (pts: Pt[], lw = 1.8) => line(c, pts, K, lw, true);
  const peak = (x: number, y: number, s: number) => {
    poly(c, [
      [x - 19 * s, y],
      [x - 3 * s, y - 33 * s],
      [x + 21 * s, y],
    ]);
    paint(c, '#efe2bc');
    ink([
      [x - 19 * s, y],
      [x - 3 * s, y - 33 * s],
    ]);
    ink([
      [x - 3 * s, y - 33 * s],
      [x + 6 * s, y - 14 * s],
      [x + 21 * s, y],
    ]);
    for (let i = 0; i < 5; i++)
      line(
        c,
        [
          [x + (1 + i * 3) * s, y - (25 - i * 5) * s],
          [x + (3 + i * 3) * s, y - 2],
        ],
        al(K, 0.65),
        1.3,
      );
  };
  const wood = (x: number, y: number, s: number) => {
    line(
      c,
      [
        [x, y],
        [x, y - 9 * s],
      ],
      K,
      2.4,
    );
    dot(c, x, y - 16 * s, 9 * s, jit(r, '#6f8a4a', 0.2), 10 * s);
    paint(c, null, K, 1.4);
    line(
      c,
      [
        [x + 2 * s, y - 10 * s],
        [x + 7 * s, y - 15 * s],
      ],
      al(K, 0.6),
      1.2,
    );
  };
  const town = (x: number, y: number, big = false) => {
    if (big) {
      for (const [a, q] of [
        [-15, 17],
        [0, 29],
        [14, 19],
      ] as const) {
        c.fillStyle = '#e6d6b0';
        c.fillRect(x + a - 6, y - q, 12, q);
        c.strokeStyle = K;
        c.lineWidth = 1.6;
        c.strokeRect(x + a - 6, y - q, 12, q);
        poly(c, [
          [x + a - 9, y - q],
          [x + a, y - q - 13],
          [x + a + 9, y - q],
        ]);
        paint(c, '#b3341f', K, 1.6);
      }
    } else {
      dot(c, x, y, 5.6, '#b3341f');
      paint(c, null, K, 1.6);
    }
  };
  const at2 = (x: number, y: number): Pt => [cx + x * SC, cy + y * SC];
  const mts = v === 'boot' ? at2(0, -230) : at2(60, -150);
  for (const [i, j] of [
    [-1, 0],
    [0, 0],
    [1, 0],
    [-0.5, 1],
    [0.6, 1],
  ] as const)
    peak(mts[0] + i * 34, mts[1] + j * 26, r.float(0.85, 1.15));
  const grove = v === 'boot' ? at2(-60, -40) : at2(-108, 90);
  for (let i = 0; i < 17; i++)
    wood(grove[0] + (i % 6) * 19 - 46 + r.float(-5, 5), grove[1] + Math.floor(i / 6) * 23 + r.float(-4, 4), r.float(0.95, 1.25));
  const N = (list: string[]) => r.pick(list),
    lab = (s: string, x: number, y: number, size: number, col = K, rot = 0, max = 220) =>
      at(c, x, y, 1, rot, () => {
        c.lineWidth = 5;
        c.strokeStyle = 'rgba(236,220,176,.75)';
        c.font = `400 ${size}px "Marck Script"`;
        c.textAlign = 'center';
        c.lineJoin = 'round';
        c.strokeText(s, 0, 0, max);
        c.fillStyle = col;
        c.fillText(s, 0, 0, max);
      });
  lab(N(['Хр. Начальства', 'Горы Отчётности', 'Пик Терпения']), mts[0], mts[1] + 50, 25);
  lab(N(['Лес Подписей', 'Тёмный Лес (светлый)', 'Роща Согласных']), grove[0], grove[1] + 70, 25);
  const pts: [Pt, string[], boolean][] = [
    [at2(v === 'boot' ? 60 : 40, v === 'boot' ? 70 : 40), ['Главк', 'Верхний Штамп', 'Старые Папки'], true],
    [at2(v === 'boot' ? -30 : -40, v === 'boot' ? -130 : -190), ['Нижний Отказ', 'Малые Просьбы'], false],
    [at2(v === 'boot' ? 120 : 104, v === 'boot' ? 160 : 118), ['Обед (закрыт)', 'Пересменок', 'Новая Очередь'], false],
    [at2(-70, v === 'boot' ? 200 : 218), ['Прописка', 'Кляузы', 'Дальний Угол'], false],
    [at2(v === 'boot' ? 40 : 84, 214), ['Порт Нельзя', 'Тупик-на-Море'], false],
  ];
  c.setLineDash([3, 6]);
  for (const [p] of pts.slice(1))
    line(c, [pts[0]![0], [(pts[0]![0][0] + p[0]) / 2 + 22, (pts[0]![0][1] + p[1]) / 2 - 10], p], '#7a4a24', 2.6, true);
  c.setLineDash([]);
  for (const [[x, y], n, big] of pts) {
    town(x, y, big);
    lab(N(n), x, y + 26, big ? 30 : 23, big ? '#8e2416' : K);
  }
  const country = N(['Ведомствия', 'Согласовань', 'Верхняя Инстанция', 'Нигдения', 'Страна Подождите']);
  // море
  const wave = (x: number, y: number) =>
    ink(
      [
        [x - 14, y],
        [x - 7, y - 6],
        [x, y],
        [x + 7, y - 6],
        [x + 14, y],
      ],
      1.4,
    );
  for (let i = 0; i < 34; i++) {
    const [x, y] = [r.float(46, w - 46), r.float(130, h - 60)];
    if (Math.hypot((x - cx) / 300, (y - cy) / 350) > 1.02) wave(x, y);
  }
  lab(N(['Море Согласований', 'Океан Бумаг']), v === 'cat' ? w * 0.13 : w * 0.1, h * 0.4, 30, '#2f5a68', -1.45, 260);
  lab(N(['Залив Отказа', 'Пролив Начальника', 'Бухта Тихая (громкая)']), w * 0.915, h * 0.4, 27, '#2f5a68', 1.4, 230);
  at(c, w * 0.17, h * 0.845, 0.92, 0.1, () => fish(c, { col: '#a8a078', dark: '#5a5a3a', belly: '#e6d8a8', ink: K, sad: true }));
  for (const s of [-1, 0, 1])
    limb(
      c,
      [
        [w * 0.2, h * 0.805],
        [w * 0.2 + s * 8, h * 0.77],
        [w * 0.2 + s * 26, h * 0.755],
      ],
      [5, 5, 2],
      '#6f98a0',
    );
  lab('тут водится', w * 0.17, h * 0.905, 24, '#8e2416');
  // кораблик с циркуляром
  at(c, w * 0.88, h * 0.2, 1, -0.05, () => {
    smooth(c, [
      [-34, -4],
      [34, -8],
      [24, 14],
      [-24, 14],
    ]);
    paint(c, '#a8703a', K, 2);
    line(
      c,
      [
        [0, -4],
        [0, -58],
      ],
      K,
      2.4,
    );
    c.fillStyle = '#f4ead0';
    c.fillRect(-22, -54, 44, 36);
    c.strokeStyle = K;
    c.lineWidth = 1.6;
    c.strokeRect(-22, -54, 44, 36);
    for (let i = 0; i < 4; i++)
      line(
        c,
        [
          [-15, -47 + i * 7],
          [15, -47 + i * 7],
        ],
        al(K, 0.6),
        1.5,
      );
  });
  // роза ветров: все стороны служебные
  at(c, w * 0.83, h * 0.865, 0.8, 0.06, () => {
    ell(c, 0, 0, 58);
    paint(c, 'rgba(236,220,176,.8)', K, 1.8);
    for (let i = 0; i < 8; i++)
      at(c, 0, 0, i % 2 ? 0.62 : 1, (i * TAU) / 8, () => {
        poly(c, [
          [0, -72],
          [9, -9],
          [0, 0],
        ]);
        paint(c, i % 2 ? '#d9a83a' : '#b3341f', K, 1.2);
        poly(c, [
          [0, -72],
          [-9, -9],
          [0, 0],
        ]);
        paint(c, '#f4ead0', K, 1.2);
      });
    for (const [s, x, y] of [
      ['Нельзя', 0, -80],
      ['Нельзя', 0, 94],
      ['Нет', -86, 7],
      ['Не', 84, 7],
    ] as const)
      text(c, s, x, y, 'hand', 23, K);
  });
  // картуш
  const T: Pt[] = [
    [-230, -34],
    [0, -46],
    [230, -34],
    [246, 6],
    [226, 42],
    [0, 50],
    [-226, 42],
    [-246, 6],
  ];
  at(c, w * 0.42, 84, 1, -0.012, () => {
    smooth(c, T);
    paint(c, lin(c, 0, -40, 0, 50, '#f6e9c0', '#dcc48a'), K, 3);
    smooth(
      c,
      T.map(([x, y]): Pt => [x * 0.95, y * 0.8]),
    );
    paint(c, null, '#b3341f', 1.6);
    text(c, country.toUpperCase(), 0, 10, 'bold', 42, '#8e2416', 390);
    text(c, r.pick(['и прилегающие последствия', 'с указанием мест, где не были', 'карта для своих']), 0, 34, 'hand', 23, K, 380);
  });
  line(
    c,
    [
      [w * 0.36, h - 52],
      [w * 0.64, h - 52],
    ],
    K,
    7,
  );
  line(
    c,
    [
      [w * 0.43, h - 52],
      [w * 0.5, h - 52],
    ],
    '#f4ead0',
    4,
  );
  line(
    c,
    [
      [w * 0.57, h - 52],
      [w * 0.635, h - 52],
    ],
    '#f4ead0',
    4,
  );
  text(c, 'масштаб: преувеличен', w / 2, h - 64, 'hand', 23, K);
  for (const [q, l] of [
    [16, 7],
    [26, 1.6],
  ] as const) {
    c.strokeStyle = K;
    c.lineWidth = l;
    c.strokeRect(q, q, w - q * 2, h - q * 2);
  }
  for (const q of [0.25, 0.5, 0.75]) {
    line(
      c,
      [
        [w * q, 0],
        [w * q + 3, h],
      ],
      'rgba(90,56,20,.16)',
      5,
    );
    line(
      c,
      [
        [w * q + 3, 0],
        [w * q + 6, h],
      ],
      'rgba(255,248,220,.3)',
      2,
    );
  }
  tex(c, w, h, 'grain', 0.5);
  vignette(c, w, h, 0.34, '80,40,8');
  const titles =
    v === 'cat'
      ? ['Страна, похожая на кота', 'Карта с хвостом', 'Очертания случайны', 'Полуостров Уши', `${country}, вид сидя`]
      : v === 'boot'
        ? ['Страна-сапог, правый', 'Карта после шага', `${country}, 45-й размер`, 'Территория под каблуком', 'Соседи просили переобуться']
        : [
            'Карта местности, которой нет',
            `${country} и окрестности`,
            'Границы по памяти',
            'Государство, пролитое на бумагу',
            'Север уточняется',
            'Географию утвердили, землю нет',
          ];
  return doc(
    r,
    titles,
    ['карта, перо, раскраска', 'картография, сепия', 'гравюра на меди, акварель'],
    ['handwriting', 'tree', 'fish', v === 'cat' && 'cat'],
  );
}

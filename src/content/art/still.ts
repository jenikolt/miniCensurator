// Натюрморт.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { COATS, catFace, fish } from './animals.ts';
import { bottlePath } from './figures.ts';
import {
  TAU,
  al,
  at,
  blob,
  dab,
  dabs,
  doc,
  dot,
  ell,
  fill,
  limb,
  lin,
  line,
  lit,
  oil,
  paint,
  poly,
  rad,
  smooth,
  text,
  variant,
} from './kit.ts';
import type { Pt } from './kit.ts';

/** Огурец: центр (0,0), длина 120. */
export function cucumber(c: Ctx, r: Rng, ink = '#1c2a12'): void {
  const P: Pt[] = [
    [-60, 4],
    [-50, -14],
    [-20, -21],
    [20, -20],
    [50, -12],
    [61, 2],
    [50, 14],
    [20, 17],
    [-20, 16],
    [-50, 15],
  ];
  smooth(c, P);
  paint(c, lin(c, 0, -20, 0, 18, '#a9c25a', [0.3, '#6f9438'], [1, '#2f4a1c']), ink, 1.6);
  c.save();
  c.clip();
  for (let i = -2; i <= 2; i++)
    line(
      c,
      [
        [-58, i * 4],
        [0, i * 8 - 3],
        [58, i * 4],
      ],
      'rgba(220,232,160,.35)',
      1.6,
      true,
    );
  c.restore();
  for (let i = 0; i < 22; i++) {
    const [x, y] = [r.float(-48, 50), r.float(-13, 12)];
    dot(c, x, y, 2.2, '#4a6a26', 1.7);
    dot(c, x - 0.7, y - 0.8, 0.9, '#dbe6a4');
  }
  line(
    c,
    [
      [-60, 4],
      [-70, 0],
    ],
    '#5d6b2c',
    4,
  );
}

export function stillLife(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      herring: ['fish', 'bottle'],
      thief: ['cat', 'fish', 'bottle'],
      pickles: ['cucumber', 'bottle'],
      dinner: ['kefir', 'bottle', 'soup'],
    }),
    ty = h * 0.58,
    wall = r.pick([
      ['#4a4434', '#1c1712'],
      ['#3f4a48', '#141a1c'],
      ['#5a3f2c', '#1f120c'],
      ['#4a4a3a', '#17170f'],
    ]);
  // стена: свет слева из форточки
  fill(c, w, h, rad(c, w * 0.18, h * 0.12, 30, h * 0.75, lit(wall[0]!, 0.25), wall[0]!, wall[1]!));
  dabs(
    c,
    r,
    [0, 0, w, ty],
    170,
    80,
    28,
    () => r.pick(wall),
    () => 0.9,
    0.25,
  );
  if (r.chance(0.5)) {
    // отрывной календарь отстал
    at(c, w * 0.78, h * 0.15, 1, 0.03, () => {
      c.fillStyle = 'rgba(10,6,4,.4)';
      c.fillRect(-46, -56, 104, 132);
      c.fillStyle = '#cfc2a0';
      c.fillRect(-52, -62, 104, 132);
      c.fillStyle = '#8e2a1e';
      c.fillRect(-52, -62, 104, 24);
      text(c, String(r.int(28, 31)), 0, 32, 'bold', 74, '#2a1c14');
      text(c, 'опять', 0, 60, 'hand', 24, '#2a1c14');
    });
  } else {
    c.fillStyle = 'rgba(255,240,200,.09)';
    poly(c, [
      [w * 0.42, h * 0.04],
      [w * 0.7, h * 0.1],
      [w * 0.66, h * 0.42],
      [w * 0.38, h * 0.38],
    ]);
    c.fill();
    line(
      c,
      [
        [w * 0.56, h * 0.06],
        [w * 0.52, h * 0.4],
      ],
      al(wall[1]!, 0.6),
      9,
    );
  }
  // стол и скатерть
  c.fillStyle = lin(c, 0, ty, 0, h, '#6b4526', '#24140c');
  c.fillRect(0, ty, w, h);
  for (let i = 0; i < 24; i++)
    line(
      c,
      [
        [0, ty + 6 + i * 16],
        [w, ty + r.float(0, 20) + i * 16],
      ],
      `rgba(${i % 2 ? '20,8,2' : '200,140,80'},.16)`,
      r.float(1, 4),
    );
  const cloth: Pt[] = [
    [-20, ty + 28],
    [w * 0.4, ty + 14],
    [w * 0.8, ty + 22],
    [w * 0.86, h * 0.8],
    [w * 0.8, h + 20],
    [-20, h + 20],
  ];
  poly(c, cloth);
  paint(c, lin(c, 0, ty, w * 0.86, h, '#f4ead2', [0.5, '#d6c8aa'], [1, '#8d7f68']));
  c.save();
  c.clip();
  const edge = h * 0.875;
  for (let i = 0; i < 12; i++) {
    const x = i * 58 + r.float(-10, 10);
    c.beginPath();
    c.moveTo(x, edge);
    c.quadraticCurveTo(x + 16, h * 0.94, x + r.float(-14, 20), h + 10);
    c.lineTo(x + 36, h + 10);
    c.quadraticCurveTo(x + 40, h * 0.94, x + 30, edge);
    c.fillStyle = lin(c, x, 0, x + 40, 0, 'rgba(60,44,30,.5)', 'rgba(60,44,30,0)');
    c.fill();
  }
  for (let i = 0; i < 7; i++) {
    const [x, y] = [r.float(0, w * 0.8), r.float(ty + 40, edge)];
    line(
      c,
      [
        [x, y],
        [x + 90, y + r.float(-20, 20)],
        [x + 170, y + r.float(-14, 30)],
      ],
      'rgba(90,70,50,.2)',
      r.float(4, 12),
      true,
    );
  }
  line(
    c,
    [
      [-10, edge + 40],
      [w * 0.4, edge + 50],
      [w * 0.86, edge + 38],
    ],
    'rgba(168,50,36,.75)',
    8,
  );
  line(
    c,
    [
      [-10, edge + 54],
      [w * 0.4, edge + 64],
      [w * 0.86, edge + 52],
    ],
    'rgba(168,50,36,.55)',
    3,
  );
  c.restore();
  const shadow = (x: number, y: number, rx: number, ry = rx * 0.22) =>
    dot(c, x + rx * 0.55, y, rx * 1.3, rad(c, x + rx * 0.5, y, 2, rx * 1.4, 'rgba(24,12,6,.6)', 'rgba(24,12,6,0)'), ry);
  const bottle = (x: number, y: number, s: number, col: string, label: string) => {
    shadow(x, y - 4, s * 17);
    at(c, x, y, s, 0, () => {
      bottlePath(c);
      paint(c, lin(c, -15, 0, 15, 0, lit(col, -0.5), [0.2, lit(col, 0.15)], [0.55, col], [1, lit(col, -0.72)]), 'rgba(10,8,6,.6)', 0.8);
      c.save();
      c.clip();
      c.fillStyle = 'rgba(10,8,4,.35)';
      c.fillRect(-20, -r.float(20, 52), 40, 60);
      c.restore();
      c.fillStyle = lin(c, -14, 0, 14, 0, '#cdbf9a', '#f3e8cb', '#8f8262');
      c.fillRect(-14, -48, 28.4, 26);
      c.strokeStyle = '#8e2a1e';
      c.lineWidth = 0.7;
      c.strokeRect(-12, -46, 24, 22);
      text(c, label, 0, -32, 'osw', 9.4, '#8e2a1e', 22);
      text(c, 'ГОСТ неизвестен', 0, -27, 'mono', 2.7, '#3a2a1a', 22);
      line(
        c,
        [
          [-10.5, -54],
          [-10.8, -12],
        ],
        'rgba(255,255,250,.55)',
        1.6,
      );
      line(
        c,
        [
          [-3, -92],
          [-3.6, -76],
          [-9, -64],
        ],
        'rgba(255,255,250,.6)',
        1.1,
        true,
      );
      c.fillStyle = '#b8935a';
      c.fillRect(-3.8, -101, 7.6, 6);
    });
  };
  const apple = (x: number, y: number, R: number, col: string) => {
    shadow(x, y + R * 0.8, R);
    smooth(c, [
      [x - R * 0.2, y - R * 0.86],
      [x + R * 0.55, y - R * 0.95],
      [x + R, y - R * 0.1],
      [x + R * 0.7, y + R * 0.8],
      [x, y + R * 0.94],
      [x - R * 0.7, y + R * 0.8],
      [x - R, y - R * 0.1],
      [x - R * 0.6, y - R * 0.95],
    ]);
    paint(c, rad(c, x - R * 0.35, y - R * 0.35, R * 0.05, R * 1.45, lit(col, 0.6), [0.25, col], [0.8, lit(col, -0.6)], [1, '#1a0d08']));
    for (let i = 0; i < 9; i++)
      line(
        c,
        [
          [x + r.float(-0.2, 0.2) * R, y - R * 0.7],
          [x + r.float(-0.8, 0.5) * R, y],
          [x + r.float(-0.5, 0.4) * R, y + R * 0.7],
        ],
        lit(col, r.float(-0.1, 0.45), 0.25),
        3,
        true,
      );
    line(
      c,
      [
        [x, y - R * 0.76],
        [x + R * 0.1, y - R * 1.2],
      ],
      '#3a2414',
      4,
    );
    dot(c, x - R * 0.42, y - R * 0.42, R * 0.15, 'rgba(255,252,240,.85)', R * 0.1, -0.7);
  };
  const glass = (x: number, y: number, s: number, tea: string | null) => {
    shadow(x, y, s * 0.4);
    const G: Pt[] = [
      [x - s * 0.36, y - s],
      [x + s * 0.36, y - s],
      [x + s * 0.27, y],
      [x - s * 0.27, y],
    ];
    if (tea) {
      poly(c, [
        [x - s * 0.33, y - s * 0.66],
        [x + s * 0.33, y - s * 0.66],
        [x + s * 0.26, y - 5],
        [x - s * 0.26, y - 5],
      ]);
      paint(c, lin(c, x - 30, 0, x + 30, 0, lit(tea, 0.2), tea, lit(tea, -0.4)));
      dot(c, x, y - s * 0.66, s * 0.33, lit(tea, 0.25), s * 0.07);
    }
    poly(c, G);
    paint(
      c,
      lin(c, x - s * 0.36, 0, x + s * 0.36, 0, 'rgba(240,250,245,.4)', 'rgba(240,250,245,.08)', 'rgba(240,250,245,.3)'),
      'rgba(250,255,250,.55)',
      2,
    );
    for (let i = -2; i <= 2; i++)
      line(
        c,
        [
          [x + i * s * 0.11, y - s * 0.55],
          [x + i * s * 0.09, y - 4],
        ],
        'rgba(255,255,255,.28)',
        2.4,
      );
    ell(c, x, y - s, s * 0.36, s * 0.08);
    paint(c, null, 'rgba(250,255,250,.7)', 2.4);
  };
  const paper = (x: number, y: number, W: number, a: number, head: string) => {
    at(c, x, y, 1, a, () => {
      c.fillStyle = 'rgba(30,16,8,.3)';
      c.fillRect(-W / 2 + 8, -46, W, 104);
      c.transform(1, 0, -0.35, 1, 0, 0);
      c.fillStyle = lin(c, -W / 2, 0, W / 2, 0, '#e9dfc4', '#c2b592');
      c.fillRect(-W / 2, -52, W, 104);
      text(c, head, 0, -28, 'bold', 24, '#2a211a', W - 30);
      for (let i = 0; i < 8; i++)
        for (let q = 0; q < 4; q++)
          line(
            c,
            [
              [-W / 2 + 12 + (q * W) / 4, -16 + i * 8],
              [-W / 2 + ((q + 1) * W) / 4 - r.float(4, 18), -16 + i * 8],
            ],
            'rgba(40,30,22,.5)',
            2,
          );
    });
  };
  const herring = (x: number, y: number, s: number, a: number) => {
    paper(x, y + 6, 330 * s, a * 0.6, r.pick(['ВЕЧЕРНЯЯ НОРМА', 'ГОЛОС ИНСТАНЦИЙ', 'ВСЁ ХОРОШО']));
    shadow(x - 30, y + 26, 90 * s, 16);
    at(c, x, y, s, a, () => fish(c, { col: '#8ea6ae', dark: '#2f4454', belly: '#efe9d4', sad: true }), true);
    for (const d of [0, 26, 50]) {
      ell(c, x + 20 + d, y + 46 + (d % 4), 17, 8, 0.2);
      paint(c, 'rgba(250,246,232,.7)', '#b9a8c0', 3);
    }
  };
  let titles: string[];
  const tags: Tag[] = [],
    glassCol = () => r.pick(['#3f7a4a', '#7a4a22', '#4a6f8a']),
    apples = (n: number, x: number, y: number) => {
      const spots = Array.from({ length: n }, (_, i): Pt => [x + i * r.float(66, 80), y + (i % 2 ? 26 : -8) + r.float(-6, 6)]).sort(
        (a, b) => a[1] - b[1],
      );
      for (const [X, Y] of spots) apple(X, Y, r.float(40, 50), r.pick(['#b32a1f', '#c98a24', '#7f9a34']));
    };
  if (v === 'herring') {
    tags.push('fish', 'bottle');
    bottle(w * 0.3, ty + 88, 4.3, glassCol(), r.pick(['УКСУС', 'НЕ ТРОГАТЬ', 'ТОРМОЗНАЯ', 'СИРОП', 'РАЗДУМЬЕ']));
    apples(r.int(2, 3), w * 0.56, ty + 74);
    glass(w * 0.46, ty + 136, 104, r.chance(0.5) ? '#8a4a1c' : null);
    herring(w * 0.44, h * 0.79, 1.3, -0.06);
    titles = [
      'Натюрморт с намёком',
      'Ужин холостяка',
      'Селёдка смотрит',
      'Завтрак вместо отчёта',
      'Закуска дала показания',
      'Рыба завёрнута в новости',
    ];
  } else if (v === 'thief') {
    tags.push('cat', 'fish', 'bottle');
    const k = r.pick(COATS);
    bottle(w * 0.2, ty + 86, 4, glassCol(), r.pick(['УКСУС', 'ВАЛЕРЬЯНА', 'СИРОП']));
    // вор за столом: виден по уши
    c.save();
    c.beginPath();
    c.rect(0, 0, w, ty + 20);
    c.clip();
    at(c, w * 0.62, ty - 50, 2.05, 0.03, () => {
      limb(
        c,
        [
          [0, 30],
          [0, 70],
        ],
        [110, 140],
        k.dark,
      );
      catFace(c, k, 0.95, '#17110f');
    });
    c.restore();
    herring(w * 0.52, h * 0.775, 1.35, -0.05);
    // лапа уже в деле
    for (const x of [0.5, 0.72]) {
      limb(
        c,
        [
          [w * x + 4, ty + 10],
          [w * x + 2, ty + 44],
          [w * x, ty + 78],
        ],
        [46, 46, 44],
        k.col,
      );
      dot(c, w * x, ty + 80, 29, rad(c, w * x - 6, ty + 72, 3, 32, k.light, k.col, k.dark), 21);
      for (const d of [-10, 2, 13])
        line(
          c,
          [
            [w * x + d, ty + 78],
            [w * x + d - 1, ty + 98],
          ],
          '#17110f',
          2.6,
        );
    }
    titles = [
      'Рыба под охраной',
      'Понятой прибыл первым',
      'Кот изымает вещдок',
      'Инвентаризация сельди',
      'Нас трое, рыба одна',
      'Взят с поличным, отпущен',
    ];
  } else if (v === 'pickles') {
    tags.push('cucumber', 'bottle');
    bottle(w * 0.24, ty + 80, 4.4, '#8aa8a0', r.pick(['ТИШИНА', 'СТЕКЛОМОЙ', '40 ПРИЧИН']));
    // трёхлитровая банка
    const [x, y, W, H] = [w * 0.58, ty + 128, 108, 300];
    shadow(x, y, 110, 22);
    const J: Pt[] = [
      [x - 66, y - H],
      [x + 66, y - H],
      [x + 70, y - H + 34],
      [x + W, y - H + 74],
      [x + W, y - 20],
      [x + W - 12, y],
      [x - W + 12, y],
      [x - W, y - 20],
      [x - W, y - H + 74],
      [x - 70, y - H + 34],
    ];
    smooth(c, J);
    paint(c, lin(c, x - W, 0, x + W, 0, 'rgba(150,170,100,.85)', 'rgba(196,208,140,.75)', 'rgba(70,84,40,.92)'));
    c.save();
    c.clip();
    for (let i = 0; i < 13; i++)
      at(
        c,
        x + ((i % 3) - 1) * 62 + r.float(-10, 10),
        y - 36 - Math.floor(i / 3) * 52 + r.float(-8, 8),
        0.95,
        r.float(-1.7, -1.2) + (i % 3 === 1 ? 0.5 : 0),
        () => cucumber(c, r),
      );
    for (let i = 0; i < 9; i++)
      line(
        c,
        [
          [x + r.float(-90, 90), y - r.float(20, 230)],
          [x + r.float(-90, 90), y - r.float(20, 230)],
        ],
        'rgba(90,110,40,.7)',
        2.4,
      );
    c.fillStyle = 'rgba(190,206,130,.28)';
    c.fillRect(x - W, y - H + 80, W * 2, H);
    c.restore();
    smooth(c, J);
    paint(c, null, 'rgba(240,250,230,.5)', 3);
    line(
      c,
      [
        [x - W + 16, y - H + 100],
        [x - W + 14, y - 40],
      ],
      'rgba(255,255,255,.6)',
      9,
    );
    c.fillStyle = lin(c, x - 70, 0, x + 70, 0, '#8d8a80', '#e2ded0', '#5a564c');
    c.fillRect(x - 70, y - H - 12, 140, 26);
    at(c, x + 6, y - 116, 1, -0.05, () => {
      c.fillStyle = '#efe4c4';
      c.fillRect(-62, -26, 124, 54);
      text(c, r.pick(['Личные, № 7', 'не вскрывать', 'для комиссии', 'свидетели']), 0, 10, 'hand', 30, '#26347a', 112);
    });
    at(c, w * 0.28, h * 0.8, 1.35, -0.12, () => cucumber(c, r));
    at(c, w * 0.48, h * 0.825, 1.2, 0.16, () => cucumber(c, r));
    glass(w * 0.14, h * 0.78, 96, null);
    titles = [
      'Огурцы в предварительном заключении',
      'Банка с характеристикой',
      'Рассол ждёт понедельника',
      'Коллектив в собственном соку',
      'Двое на свободе',
      'Хрустят, но молчат',
    ];
  } else {
    tags.push('kefir', 'bottle', 'soup');
    const [x, y] = [w * 0.26, ty + 92];
    shadow(x, y, 66);
    smooth(c, [
      [x - 30, y - 330],
      [x + 30, y - 330],
      [x + 32, y - 280],
      [x + 64, y - 220],
      [x + 64, y - 14],
      [x + 52, y + 4],
      [x - 52, y + 4],
      [x - 64, y - 14],
      [x - 64, y - 220],
      [x - 32, y - 280],
    ]);
    paint(c, lin(c, x - 64, 0, x + 64, 0, '#c9c4b4', [0.25, '#fbf8ec'], [0.6, '#e6e0ce'], [1, '#857e6e']), 'rgba(250,255,250,.5)', 3);
    c.fillStyle = lin(c, x - 34, 0, x + 34, 0, '#3f8a5a', '#a9dcb4', '#1f4f34');
    c.fillRect(x - 35, y - 344, 70, 24);
    for (let i = -3; i <= 3; i++)
      line(
        c,
        [
          [x + i * 10, y - 342],
          [x + i * 10, y - 322],
        ],
        'rgba(10,40,20,.35)',
        2,
      );
    text(c, 'КЕФИР', x, y - 118, 'osw', 34, '#2f6a8a', 92);
    text(c, 'вчерашний', x, y - 88, 'hand', 24, '#2f6a8a', 88);
    line(
      c,
      [
        [x - 53, y - 206],
        [x - 54, y - 30],
      ],
      'rgba(255,255,255,.8)',
      6,
    );
    // тарелка: из супа кто-то выглядывает
    const [sx, sy] = [w * 0.56, h * 0.76];
    shadow(sx, sy + 24, 170, 40);
    ell(c, sx, sy, 196, 74);
    paint(c, lin(c, sx - 190, 0, sx + 190, 0, '#fbf6e8', '#d9cfb8', '#9a8f78'), 'rgba(60,44,30,.5)', 2);
    ell(c, sx, sy, 178, 64);
    paint(c, null, '#2f5f8a', 4);
    ell(c, sx, sy - 2, 138, 46);
    paint(c, lin(c, sx - 130, sy, sx + 130, sy, '#c9702a', '#b0401f', '#7a2418'), 'rgba(60,30,20,.5)', 2);
    for (let i = 0; i < 20; i++) {
      const a = r.float(0, TAU),
        q = Math.sqrt(r.next());
      dot(
        c,
        sx + Math.cos(a) * q * 118,
        sy - 2 + Math.sin(a) * q * 36,
        r.float(4, 11),
        r.pick(['#e8a03c', '#f0c060', '#7a9a34', '#d9582a']),
        r.float(3, 6),
        a,
      );
    }
    for (const s of [-1, 1]) {
      dot(c, sx + s * 26, sy - 14, 17, '#f4ecd2', 13);
      dot(c, sx + s * 26 + 4, sy - 13, 6.5, '#1a1210');
    }
    limb(
      c,
      [
        [w * 0.93, h * 0.66],
        [w * 0.84, h * 0.74],
        [w * 0.77, h * 0.79],
      ],
      [10, 9, 12],
      '#c9c4b8',
    );
    apples(1, w * 0.86, ty + 60);
    // хлеб
    smooth(c, blob(r, w * 0.18, h * 0.82, 78, 34, 0.08, 10));
    paint(c, rad(c, w * 0.16, h * 0.8, 6, 84, '#b8783a', '#7a4620', '#3a1f10'));
    for (const d of [-30, 0, 30])
      line(
        c,
        [
          [w * 0.18 + d - 12, h * 0.8],
          [w * 0.18 + d + 12, h * 0.815],
        ],
        '#e0b070',
        5,
      );
    titles = [
      'Суп всё видел',
      'Обед смотрит в ответ',
      'Комплексный обед с наблюдением',
      'Кефир без последствий',
      'Диета по приговору',
      'Первое осудило второе',
    ];
  }
  for (let i = 0; i < 40; i++) dab(c, r, r.float(0, w), r.float(ty + 20, h), 0.1, 30, 8, r.pick(['#efe4c9', '#8d7f68']), 0.12);
  oil(c, w, h, r, { cracks: 0.42, brush: 0.36, dark: 0.55 });
  return doc(r, titles, ['натюрморт, масло', 'холст, масло, закуска', 'мёртвая натура, живой взгляд'], tags);
}

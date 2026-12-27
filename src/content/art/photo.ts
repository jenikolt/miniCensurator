// Фото, с которого кого-то убрали.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { horse } from './animals.ts';
import { TONES, bossBody, bossHead, look } from './boss.ts';
import { birch, person, tractor } from './figures.ts';
import { at, doc, dot, fill, jit, limb, lin, line, paint, poly, rad, smooth, tex, text, variant, vignette } from './kit.ts';
import type { Pt } from './kit.ts';

// ─────────── фотоснимок ───────────
export function photo(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      council: ['boss', 'face', 'handwriting'],
      field: ['tractor', 'birch', 'tree', 'handwriting'],
      rider: ['horse', 'fence', 'handwriting'],
    }),
    S = { d: '#2b2017', m: '#7d6546', l: '#d6c39a', p: '#ecdfc0' };
  // альбомный лист
  fill(c, w, h, '#3a3029');
  tex(c, w, h, 'fibre', 0.5);
  tex(c, w, h, 'cloud', 0.6, 'overlay');
  const [x0, y0, W, H] = [46, 56, w - 92, h - 226];
  c.fillStyle = 'rgba(0,0,0,.4)';
  c.fillRect(x0 - 8, y0 - 4, W + 24, H + 24);
  c.fillStyle = S.p;
  c.fillRect(x0 - 12, y0 - 12, W + 24, H + 24);
  c.save();
  c.beginPath();
  c.rect(x0, y0, W, H);
  c.clip();
  c.translate(x0, y0);
  fill(c, W, H, lin(c, 0, 0, 0, H, '#cdb88c', '#e0cfa4', '#a88c60'));
  const how = r.pick(v === 'rider' ? (['scrape', 'ink', 'cut'] as const) : (['ink', 'scrape', 'ficus', 'cut'] as const));
  let gone: Pt = [0, 0],
    size = 1;
  if (v === 'council') {
    // стена, портьера, герань
    fill(c, W, H, lin(c, 0, 0, W, H, '#9c8259', '#6b5438'));
    for (let x = 0; x < W; x += 42)
      line(
        c,
        [
          [x, 0],
          [x, H],
        ],
        'rgba(50,36,22,.25)',
        16,
      );
    const seats = r.shuffle([0, 1, 2]),
      lost = seats[0]!;
    for (let row = 0; row < 2; row++)
      for (let i = 0; i < (row ? 3 : 4); i++) {
        const x = row ? W * (0.18 + i * 0.32) : W * (0.06 + i * 0.29),
          y = row ? H * 0.52 : H * 0.24,
          s = row ? 0.98 : 0.74;
        if (row && i === lost) [gone, size] = [[x, y], 1.05];
        at(c, x, y, s, r.float(-0.03, 0.03), () => {
          const k = look(r, TONES.sepia, i === 1 && row ? { style: 'bald', brow: 1 } : {});
          bossBody(
            c,
            r,
            {
              cloth: r.pick(['#4a3a2a', '#5d4a34', '#3a2e22']),
              trim: r.pick(['#33261b', '#8a7350']),
              ink: S.d,
              epaulettes: i === 1 && row === 1,
              shirt: '#d6c39a',
            },
            k,
          );
          bossHead(c, r, k);
        });
      }
  } else {
    // выезд на природу
    c.fillStyle = lin(c, 0, H * 0.5, 0, H, '#a88e62', '#6b5436');
    c.fillRect(0, H * 0.54, W, H);
    for (let i = 0; i < 150; i++)
      line(
        c,
        [
          [r.float(0, W), H * r.float(0.62, 1)],
          [r.float(0, W) * 0.02 + i * (W / 150), H * r.float(0.6, 0.98)],
        ].map(([x, y], q) => (q ? [i * (W / 150) + 5, y! - 14] : [i * (W / 150), y!])) as Pt[],
        'rgba(60,44,26,.5)',
        2,
      );
    if (v === 'field') {
      for (const x of [0.1, 0.27, 0.9])
        at(c, W * x, H * 0.72, 1, 0, () =>
          birch(c, r, H * 0.68, 24, ['#6b5636', '#8a7350', '#4f3d26'], { bark: '#e2d3ac', ink: S.d, leaves: 120, size: 6.5 }),
        );
      at(c, W * 0.6, H * 0.76, 2.5, 0, () => tractor(c, { body: '#6b5236', dark: S.d, hub: '#b39a6a', glass: '#cbb88e' }));
    } else {
      for (let i = 0; i < 24; i++) {
        c.fillStyle = r.pick(['#8a7048', '#7d6440', '#987d54']);
        poly(c, [
          [i * 28, H * 0.66],
          [i * 28, H * 0.4],
          [i * 28 + 12, H * 0.37],
          [i * 28 + 24, H * 0.4],
          [i * 28 + 24, H * 0.66],
        ]);
        paint(c, c.fillStyle as string, 'rgba(43,32,23,.6)', 2);
      }
      dot(c, W * 0.44, H * 0.905, 230, 'rgba(43,32,23,.35)', 20);
      at(c, W * 0.44, H * 0.9, 3.1, 0, () => {
        horse(c, 'stand', lin(c, 0, -110, 0, 0, '#8a6d48', '#4a3622'), S.d, '#c9b083');
        poly(c, [
          [-22, -73],
          [6, -73],
          [2, -52],
          [-20, -52],
        ]);
        paint(c, S.d, null);
        limb(
          c,
          [
            [-24, -76],
            [-10, -71],
            [8, -79],
          ],
          [5, 6, 5],
          '#5d4326',
        );
        line(
          c,
          [
            [-6, -54],
            [-5, -38],
          ],
          S.d,
          1.6,
        );
        line(
          c,
          [
            [62, -80],
            [40, -78],
            [6, -78],
          ],
          S.d,
          1.6,
        );
      });
    }
    const xs = v === 'field' ? [0.11, 0.25, 0.39, 0.88] : [0.86],
      lost = v === 'field' ? r.pick([1, 2]) : -1;
    xs.forEach((x, i) => {
      if (i === lost) [gone, size] = [[W * x, H * 0.7], 0.95];
      if (i !== lost || how !== 'ficus')
        at(c, W * x, H * 0.95, 2.6, 0, () =>
          person(c, { coat: r.pick(['#5d4a34', '#8a7350', '#4a3a2a']), dark: S.d, skin: '#cdb084', hat: r.int(0, 4), bag: r.int(0, 2) }),
        );
    });
    if (v === 'rider') [gone, size] = [[W * 0.41, H * 0.34], 1];
  }
  // человека здесь никогда не было
  at(c, gone[0], gone[1], size, 0, () => {
    const body: Pt[] =
      v === 'council'
        ? [
            [-96, -128],
            [96, -128],
            [112, 60],
            [214, 160],
            [244, 470],
            [-244, 470],
            [-214, 160],
            [-112, 60],
          ]
        : v === 'field'
          ? [
              [-24, -132],
              [24, -132],
              [34, -84],
              [62, -40],
              [70, 60],
              [50, 192],
              [-50, 192],
              [-70, 60],
              [-62, -40],
              [-34, -84],
            ]
          : [
              [-18, -168],
              [20, -168],
              [30, -118],
              [58, -92],
              [66, -10],
              [44, 34],
              [52, 150],
              [26, 196],
              [0, 150],
              [-22, 44],
              [-58, -4],
              [-50, -92],
              [-28, -118],
            ];
    if (how === 'ink') {
      c.save();
      smooth(c, body);
      c.clip();
      smooth(c, body);
      paint(c, 'rgba(14,12,20,.82)');
      c.restore();
      const [bx, by, bw, bh] = v === 'council' ? [-110, -140, 220, 260] : v === 'field' ? [-46, -130, 92, 310] : [-40, -160, 90, 330];
      const pts: Pt[] = Array.from({ length: 46 }, (_, i): Pt => [
        i % 2 ? bx + r.float(-14, 20) : bx + bw + r.float(-20, 14),
        by + (i / 45) * bh + r.float(-8, 8),
      ]);
      line(c, pts, '#0e0c14', 9, true);
      for (let i = 0; i < 9; i++) dot(c, r.float(bx - 40, bx + bw + 40), r.float(by, by + bh + 60), r.float(2, 7), '#0e0c14');
    } else if (how === 'scrape') {
      smooth(c, body);
      paint(c, 'rgba(236,223,192,.86)');
      for (let i = 0; i < 60; i++) {
        const [x, y] = [r.float(-70, 70), r.float(-120, 150)];
        line(
          c,
          [
            [x, y],
            [x + r.float(-50, 50), y + r.float(20, 60)],
          ],
          r.chance(0.6) ? 'rgba(248,240,218,.8)' : 'rgba(90,70,46,.35)',
          r.float(1, 4),
        );
      }
    } else if (how === 'cut') {
      smooth(c, body);
      paint(c, '#2a221d', '#f4ead0', 5);
    } else {
      // фикус: проверен, лишнего не говорил
      smooth(c, body);
      paint(c, v === 'council' ? '#84704c' : '#bfa676');
      poly(c, [
        [-46, 60],
        [46, 60],
        [34, 160],
        [-34, 160],
      ]);
      paint(c, lin(c, -46, 0, 46, 0, '#a88a5a', '#4a3622'), S.d, 3);
      line(
        c,
        [
          [0, 62],
          [6, -40],
          [-4, -150],
        ],
        S.d,
        8,
        true,
      );
      for (let i = 0; i < 15; i++) {
        const s = i % 2 ? 1 : -1,
          y = 40 - i * 13;
        dot(c, s * 44, y - 14, 46, jit(r, '#5d4d32', 0.2), 17, s * -0.55);
        line(
          c,
          [
            [0, y],
            [s * 80, y - 38],
          ],
          '#a8946a',
          2,
        );
      }
      if (v === 'council')
        for (const s of [-1, 1])
          line(
            c,
            [
              [s * 150, 170],
              [s * 176, 300],
            ],
            'rgba(236,223,192,.5)',
            3,
          );
    }
  });
  c.restore();
  // выцветание, царапины, залом
  c.save();
  c.translate(x0, y0);
  c.beginPath();
  c.rect(0, 0, W, H);
  c.clip();
  c.globalCompositeOperation = 'color'; // любая краска выцветает в сепию
  c.fillStyle = '#a58a60';
  c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = rad(c, W / 2, H / 2, H * 0.25, H * 0.75, 'rgba(236,214,160,.12)', 'rgba(60,36,14,.5)');
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 16; i++) {
    const x = r.float(0, W);
    line(
      c,
      [
        [x, r.float(0, H)],
        [x + r.float(-8, 8), r.float(0, H)],
      ],
      'rgba(255,248,224,.3)',
      r.float(0.5, 1.4),
    );
  }
  const a = r.float(60, 170);
  line(
    c,
    [
      [W - a, 0],
      [W, a * 1.3],
    ],
    'rgba(255,246,220,.8)',
    2.6,
  );
  line(
    c,
    [
      [W - a - 4, 0],
      [W, a * 1.3 + 5],
    ],
    'rgba(60,40,20,.4)',
    2,
  );
  c.restore();
  tex(c, w, h, 'grain', 0.75);
  for (const [x, y, q] of [
    [x0 - 12, y0 - 12, 0],
    [x0 + W + 12, y0 - 12, 1],
    [x0 + W + 12, y0 + H + 12, 2],
    [x0 - 12, y0 + H + 12, 3],
  ] as const)
    at(c, x, y, 1, (q * Math.PI) / 2, () => {
      poly(c, [
        [-7, -7],
        [54, -7],
        [-7, 54],
      ]);
      paint(c, '#1c1613', 'rgba(255,240,210,.15)', 2);
    });
  const note = {
    council: [
      'Правление. Слева направо: Иван Ильич, никто',
      'Нас было семеро, теперь тоже семеро',
      'Шестеро и пятно. Пятно выбыло',
      'Справа от меня — никого, и не было',
    ],
    field: [
      'Коллектив и трактор. Одного не помним',
      'На выезде. Кто с краю — не спрашивать',
      'Природа, люди, пробел',
      'Весна. Все, кого можно',
    ],
    rider: ['Конь в порядке. Седок отозван', 'Конь. Просто конь', 'Скакал без никого', 'На память от коня'],
  }[v];
  text(c, r.pick(note), w / 2, h - 88, 'hand', 40, '#efe2c0', w - 70);
  text(c, r.pick(['сверено', 'лишних нет', 'исправленному верить', 'фото до уточнения']), w * 0.72, h - 42, 'hand', 30, '#c9b48a');
  vignette(c, w, h, 0.25);
  const titles = {
    council: [
      'Правление в неполном составе',
      'Все на месте, кроме места',
      'Кого-то не хватает (никого)',
      'Групповой портрет с поправкой',
      'Состав уточнён',
      'Семеро, минус по ведомости',
    ],
    field: [
      'Коллектив без пятого',
      'Выезд на природу, отредактирован',
      'Весенняя сверка людей',
      'Трактор остался',
      'Передовики и пробел',
      'Стоял тут, говорят',
    ],
    rider: [
      'Конь без командования',
      'Седок отозван',
      'Лошадь ничего не скажет',
      'Конная прогулка, односторонняя',
      'Памятник коню при жизни',
    ],
  }[v];
  return doc(
    r,
    titles,
    ['фотоснимок, ретушь, страх', 'бромосеребро, тушь, ножницы', 'фото из дела, уточнённое'],
    [
      'handwriting',
      v === 'council' && 'boss',
      v === 'council' && 'face',
      v === 'field' && 'tractor',
      v === 'field' && 'birch',
      v === 'field' && 'tree',
      v === 'rider' && 'horse',
      v === 'rider' && 'fence',
    ],
  );
}

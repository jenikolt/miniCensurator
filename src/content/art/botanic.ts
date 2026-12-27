// Ботаническая таблица.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { fish } from './animals.ts';
import { bottlePath } from './figures.ts';
import { TAU, al, at, doc, dot, ell, jit, limb, lin, line, paint, poly, rad, sheet, smooth, text, variant, vignette } from './kit.ts';
import type { Pt } from './kit.ts';
import { cucumber } from './still.ts';

// ─────────── ботаника ───────────
export function botanic(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      fish: ['fish', 'handwriting'],
      bottle: ['bottle', 'handwriting'],
      cucumber: ['cucumber', 'handwriting'],
      stamp: ['handwriting', 'circles'],
      eye: ['handwriting'],
    }),
    K = '#2c2419';
  sheet(c, w, h, r, '#efe5ca', 0.75);
  c.strokeStyle = al(K, 0.6);
  c.lineWidth = 2;
  c.strokeRect(30, 30, w - 60, h - 60);
  c.lineWidth = 0.8;
  c.strokeRect(37, 37, w - 74, h - 74);
  const leafCol = r.pick([
    ['#6f8a3f', '#3f5a26', '#c9cf8a'],
    ['#5f8060', '#2f4a34', '#b9cfa8'],
    ['#8a8a3a', '#55561f', '#d9d08a'],
  ]);
  /** Лист с жилками и штриховкой пером. */
  const leaf = (x: number, y: number, a: number, L: number, W: number) =>
    at(c, x, y, 1, a, () => {
      const P: Pt[] = [
        [0, 0],
        [L * 0.2, -W * 0.8],
        [L * 0.55, -W],
        [L * 0.86, -W * 0.4],
        [L, 0],
        [L * 0.86, W * 0.4],
        [L * 0.55, W],
        [L * 0.2, W * 0.8],
      ];
      smooth(c, P);
      paint(c, lin(c, 0, -W, 0, W, jit(r, leafCol[2]!, 0.1), leafCol[0]!, leafCol[1]!), al(K, 0.85), 1.6);
      line(
        c,
        [
          [-6, 0],
          [L * 0.95, 0],
        ],
        K,
        1.8,
      );
      for (let i = 1; i < 8; i++)
        for (const s of [-1, 1])
          line(
            c,
            [
              [L * i * 0.11, 0],
              [L * (i * 0.11 + 0.08), s * W * 0.5],
              [L * (i * 0.11 + 0.13), s * W * Math.sin((i / 8) * Math.PI) * 0.85],
            ],
            al(K, 0.45),
            0.9,
            true,
          );
      for (let i = 0; i < 12; i++)
        line(
          c,
          [
            [L * (0.2 + i * 0.05), W * 0.35],
            [L * (0.22 + i * 0.05), W * 0.75],
          ],
          al(K, 0.3),
          0.8,
        );
    });
  const X = w * 0.47,
    top = h * 0.16,
    bot = h * 0.69,
    axis = (t: number): Pt => [X + Math.sin(t * 3.4 + 0.4) * 26, bot + (top - bot) * t];
  // корни: ищут основания
  for (let i = 0; i < 13; i++) {
    const s = (i - 6) / 6,
      L = r.float(50, 104);
    limb(
      c,
      [
        [X + 8 + s * 10, bot - 6],
        [X + 8 + s * 56, bot + L * 0.4],
        [X + 8 + s * 88 + r.float(-10, 10), bot + L * 0.8],
        [X + 8 + s * 100, bot + L],
      ],
      [9, 6, 3, 0.8],
      '#a9825a',
    );
    line(
      c,
      [
        [X + 8 + s * 10, bot],
        [X + 8 + s * 56, bot + L * 0.4],
        [X + 8 + s * 88, bot + L * 0.8],
      ],
      al(K, 0.5),
      1,
      true,
    );
  }
  line(
    c,
    [
      [30, bot],
      [X - 90, bot + 3],
    ],
    al(K, 0.35),
    1.2,
  );
  line(
    c,
    [
      [X + 110, bot + 2],
      [w - 34, bot - 2],
    ],
    al(K, 0.35),
    1.2,
  );
  limb(c, [0, 0.25, 0.5, 0.75, 1].map(axis), [19, 16, 12, 9, 5], lin(c, X - 14, 0, X + 30, 0, leafCol[2]!, leafCol[1]!));
  line(
    c,
    [0.02, 0.25, 0.5, 0.75, 1].map(t => [axis(t)[0] + 5, axis(t)[1]] as Pt),
    al(K, 0.6),
    1.2,
    true,
  );
  const fruit = (x: number, y: number, s: number, a: number, i: number) =>
    at(c, x, y, s, a, () => {
      if (v === 'fish')
        at(c, 0, 62, 0.62, Math.PI / 2, () =>
          fish(c, { col: i % 2 ? '#c98a6a' : '#8aa3a8', dark: i % 2 ? '#7a3a28' : '#3a5560', belly: '#efe6cc', ink: K, sad: true }),
        );
      if (v === 'cucumber') {
        at(c, 0, 66, 1, Math.PI / 2, () => cucumber(c, r, K));
        for (const q of [-1, 1]) {
          dot(c, q * 7, 78, 5.4, '#f4eed8');
          paint(c, null, K, 1.2);
          dot(c, q * 7 + 1, 79, 2.4, K);
        }
        line(
          c,
          [
            [-7, 97],
            [0, 94],
            [7, 97],
          ],
          K,
          1.8,
          true,
        );
      }
      if (v === 'bottle')
        at(c, 0, -4, 1.15, Math.PI, () => {
          c.translate(0, 96);
          bottlePath(c);
          paint(
            c,
            lin(c, -15, 0, 15, 0, i % 2 ? '#4a7a50' : '#8a5a2c', i % 2 ? '#b9d8a4' : '#e0b070', i % 2 ? '#2f5236' : '#5a3416'),
            K,
            1.4,
          );
          c.fillStyle = '#f1e6c8';
          c.fillRect(-13, -46, 27, 20);
          c.save();
          c.rotate(Math.PI);
          text(c, ['0,5', '0,7', 'проба'][i % 3]!, 0, 40, 'hand', 14, '#7a2418', 24);
          c.restore();
        });
      if (v === 'stamp') {
        limb(
          c,
          [
            [0, 0],
            [0, 26],
          ],
          [9, 13],
          '#8a5a30',
        );
        dot(c, 0, 8, 13, rad(c, -4, 4, 1, 14, '#d9a068', '#7a4a24'));
        c.fillStyle = lin(c, -26, 0, 26, 0, '#b8844e', '#5a3418');
        c.fillRect(-26, 26, 52, 11);
        dot(c, 0, 60, 26, 'rgba(168,40,28,.12)');
        for (const q of [26, 20]) {
          ell(c, 0, 62, q);
          paint(c, null, 'rgba(168,40,28,.85)', q === 26 ? 3 : 1.4);
        }
        text(c, ['НЕТ', '№', 'КОПИЯ'][i % 3]!, 0, 67, 'osw', 14, 'rgba(168,40,28,.9)', 36);
      }
      if (v === 'eye') {
        dot(c, 0, 44, 32, rad(c, -8, 34, 3, 40, '#fffaf0', '#e6dcc4', '#a8987c'));
        paint(c, null, K, 1.6);
        for (let q = 0; q < 7; q++)
          line(
            c,
            [
              [Math.cos(q) * 31, 44 + Math.sin(q) * 31],
              [Math.cos(q) * 20, 44 + Math.sin(q) * 21],
            ],
            'rgba(178,50,36,.55)',
            1,
          );
        dot(c, 3, 50, 15, ['#5d7a3a', '#3f6a7a', '#8a5a2c'][i % 3]!);
        dot(c, 3, 50, 7, '#120d0b');
        dot(c, -2, 45, 3.6, '#fff');
        smooth(c, [
          [-34, 40],
          [-20, 10],
          [0, 4],
          [20, 10],
          [34, 40],
          [0, 26],
        ]);
        paint(c, leafCol[0]!, K, 1.6);
        for (let q = -2; q <= 2; q++)
          line(
            c,
            [
              [q * 13, 32 - Math.abs(q) * -2],
              [q * 16, 42 - Math.abs(q)],
            ],
            K,
            1.6,
          );
      }
    });
  const T = [0.16, 0.34, 0.5, 0.66, 0.8];
  const hang: (() => void)[] = []; // плоды поверх листвы
  T.forEach((t, i) => {
    const [x, y] = axis(t),
      s = i % 2 ? 1 : -1,
      L = 196 - i * 24;
    leaf(x, y, s > 0 ? -0.35 - i * 0.05 : Math.PI + 0.35 + i * 0.05, L, 30 - i * 2.4);
    // плодоножка с другой стороны
    const [fx, fy] = [x - s * (118 - i * 8), y - 36];
    hang.push(() => {
      limb(
        c,
        [
          [x, y - 8],
          [x - s * 56, y - 76 + i * 5],
          [fx, fy],
        ],
        [6, 4, 3],
        leafCol[1]!,
      );
      fruit(fx, fy, 1.08 - i * 0.05, r.float(-0.12, 0.12), i);
    });
  });
  hang.forEach(f => f());
  const [tx, ty] = axis(1);
  // цветок-бумага
  for (let i = 0; i < 7; i++)
    at(c, tx, ty, 1, -Math.PI / 2 + (i - 3) * 0.44, () => {
      poly(c, [
        [4, -9],
        [50, -17],
        [54, 14],
        [4, 9],
      ]);
      paint(c, i % 2 ? '#f6eed6' : '#e9ddbc', K, 1.4);
      for (let q = 0; q < 3; q++)
        line(
          c,
          [
            [18, -6 + q * 6],
            [46, -9 + q * 8],
          ],
          al(K, 0.4),
          1,
        );
    });
  dot(c, tx, ty, 13, '#a8321f');
  paint(c, null, K, 1.4);
  // выноски
  const blue = '#2b3a6e',
    note = (x: number, y: number, a: Pt, s: string, al2: CanvasTextAlign) => {
      text(c, s, x, y, 'hand', 26, blue, 180, al2);
      const L = Math.min(180, c.measureText(s).width) + 8;
      line(c, [[x + (al2 === 'left' ? L : -L), y - 8], a], al(K, 0.55), 1);
    };
  const N = {
    fish: ['плод, дышит жабрами', 'лист несъедобен', 'корень хочет к морю'],
    bottle: ['плод, 0,5 спелости', 'лист закусочный', 'корень зла'],
    cucumber: ['плод смотрит на вас', 'лист ни при чём', 'корень осуждает'],
    stamp: ['плод круглый, гербовый', 'лист, форма № 4', 'корень в архиве'],
    eye: ['плод видит', 'лист моргает', 'корень подслушивает'],
  }[v];
  note(w - 56, h * 0.13, [tx + 46, ty - 14], 'цветок входящий', 'right');
  note(56, h * 0.655, axis(0.05), N[1]!, 'left');
  note(w - 56, h * 0.76, [X + 80, bot + 60], N[2]!, 'right');
  note(56, h * 0.115, [axis(0.8)[0] - 86, axis(0.8)[1] - 20], N[0]!, 'left');
  // разрез
  ell(c, w * 0.16, h * 0.77, 40, 40);
  paint(c, '#e9dfb8', K, 2);
  for (let i = 0; i < 8; i++)
    line(
      c,
      [
        [w * 0.16, h * 0.77],
        [w * 0.16 + Math.cos((i * TAU) / 8) * 36, h * 0.77 + Math.sin((i * TAU) / 8) * 36],
      ],
      al(K, 0.6),
      1.2,
    );
  dot(c, w * 0.16, h * 0.77, 14, '#a8321f');
  text(c, 'разрез: пусто', w * 0.16, h * 0.77 + 64, 'hand', 23, blue, 150);
  const names = {
    fish: ['Лещ кустовой', 'Сельдь садовая вьющаяся', 'Окунь обыкновенный, двулетний'],
    bottle: ['Стеклотара болотная', 'Полушка дикая', 'Бутыль плакучая'],
    cucumber: ['Огурец подозрительный', 'Огурец сидячий, наблюдающий', 'Огурец без прописки'],
    stamp: ['Печатник ползучий', 'Резолюция полевая', 'Канцелярия вульгарная'],
    eye: ['Соглядатай комнатный', 'Глазок придверный', 'Очевидец лесной'],
  }[v];
  const name = r.pick(names);
  text(c, name.toUpperCase(), w / 2, h - 96, 'bold', 38, K, w - 130);
  text(
    c,
    `Табл. ${r.int(12, 98)}. ${r.pick(['Растёт, где не просили.', 'Полив запрещён, но помогает.', 'Встречается в приёмных.', 'К гербарию не допущен.'])}`,
    w / 2,
    h - 62,
    'serif',
    22,
    K,
    w - 130,
  );
  vignette(c, w, h, 0.16, '110,66,18');
  const tags: Tag[] = ['handwriting'];
  if (v !== 'stamp' && v !== 'eye') tags.push(v);
  if (v === 'stamp') tags.push('circles');
  return doc(
    r,
    [name, `${name}, вид сбоку`, 'Лист из атласа вредных растений', 'Определитель для своих', 'Сорняк с полномочиями', 'Флора приёмной'],
    ['ботаническая таблица, акварель', 'акварель, перо, гербарий', 'литография, раскраска от руки'],
    tags,
  );
}

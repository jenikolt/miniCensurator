// Детский рисунок.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { horse } from './animals.ts';
import { queue, tractor } from './figures.ts';
import { TAU, al, at, doc, fill, line, ring, roll, shaky, tex, text, variant, vignette } from './kit.ts';
import type { Pt } from './kit.ts';

const C = {
  k: '#2b2625',
  r: '#c9302a',
  b: '#2f62ab',
  g: '#4a9a3f',
  y: '#eab01c',
  o: '#dc7a28',
  br: '#8a4f2c',
  p: '#7f5fae',
  pk: '#e58a9c',
  gr: '#8d8f92',
};
export function child(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      dad: ['boss', 'fence'],
      cat: ['cat', 'fence'],
      tractor: ['tractor', 'fence'],
      horse: ['horse', 'fence'],
      queue: ['queue'],
    }),
    tags: (Tag | false)[] = ['sun', 'handwriting'];
  fill(c, w, h, '#f6f0df');
  c.lineCap = c.lineJoin = 'round';
  /** Мелок: два прохода, рука гуляет. */
  const wax = (pts: readonly Pt[], col: string, lw = 8, k = 4) => {
    for (const a of [0.85, 0.55]) line(c, shaky(r, pts, k, 34), al(col, a), lw * (a > 0.6 ? 1 : 0.7), true);
  };
  const seg = (x0: number, y0: number, x1: number, y1: number, col: string, lw = 8, k = 4) =>
    wax(
      [
        [x0, y0],
        [x1, y1],
      ],
      col,
      lw,
      k,
    );
  const loop = (x: number, y: number, rx: number, ry: number, col: string, lw = 8) => {
    // круг не сходится: рука пришла чуть не туда
    const p = ring(x, y, rx, ry, 11, r.float(0, 6));
    wax([...p, [p[1]![0] * 0.94 + x * 0.06, p[1]![1] * 0.94 + y * 0.06]], col, lw, Math.min(4, rx * 0.12));
  };
  /** Закраска каракулями: вылезает за контур. */
  const scrub = (x: number, y: number, W: number, H: number, col: string, a = 0.5, lw = 13) => {
    const n = Math.max(4, Math.round((W + H) / 17)),
      pts: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      pts.push(
        i % 2
          ? [x + W * Math.min(1, t * 1.6) + r.float(-6, 8), y + H * Math.max(0, t * 1.6 - 0.6) + r.float(-6, 6)]
          : [x + W * Math.max(0, t * 1.6 - 0.6) + r.float(-8, 6), y + H * Math.min(1, t * 1.6) + r.float(-6, 6)],
      );
    }
    line(c, pts, al(col, a), lw);
    line(
      c,
      pts.map(([p, q]): Pt => [p + 5, q + 4]),
      al(col, a * 0.6),
      lw * 0.6,
    );
  };
  const spot = (x: number, y: number, R: number, col: string) => {
    seg(x - R * 0.3, y, x + R * 0.3, y + 1, col, R * 1.4, 1);
  };
  const say = (s: string, x: number, y: number, size: number, col: string, max = 1e3) => {
    // буквы пляшут каждая по-своему
    c.font = `400 ${size}px "Marck Script"`;
    const k = Math.min(1, max / (c.measureText(s).width * 1.06));
    c.font = `400 ${size * k}px "Marck Script"`;
    let X = x - (c.measureText(s).width * 1.06) / 2;
    c.textAlign = 'left';
    for (const ch of s) {
      at(c, X, y + r.float(-6, 6), 1, r.float(-0.13, 0.13), () => {
        c.fillStyle = c.strokeStyle = col;
        c.lineWidth = 2.6;
        c.fillText(ch, 0, 0);
        c.strokeText(ch, 0, 0);
      });
      X += c.measureText(ch).width * 1.06;
    }
  };
  // небо полосой сверху, трава полосой снизу: между ними ничего нет
  for (let i = 0; i < 3; i++)
    wax(
      [
        [-10, 16 + i * 17],
        [w * 0.3, 22 + i * 17],
        [w * 0.7, 12 + i * 17],
        [w + 10, 20 + i * 17],
      ],
      C.b,
      15,
      6,
    );
  const gy = h * 0.8;
  wax(
    [
      [-10, gy + 8],
      [w * 0.5, gy],
      [w + 10, gy + 6],
    ],
    C.g,
    9,
    5,
  );
  for (let i = 0; i < 44; i++)
    seg(i * 17 - 6, gy + 30, i * 17 + r.float(-3, 12), gy - r.float(6, 24), r.chance(0.8) ? C.g : '#7ab648', 7, 2);
  const right = r.chance(0.5),
    X = (x: number) => (right ? x : w - x);
  // солнце с лицом
  const [sx, sy] = [X(w * 0.86), h * 0.16];
  scrub(sx - 40, sy - 42, 80, 82, C.y, 0.75, 16);
  loop(sx, sy, 54, 52, C.o, 7);
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * TAU + 0.2,
      L = r.float(94, 122);
    seg(sx + Math.cos(a) * 68, sy + Math.sin(a) * 68, sx + Math.cos(a) * L, sy + Math.sin(a) * L, C.y, 9, 3);
  }
  spot(sx - 17, sy - 8, 6, C.k);
  spot(sx + 17, sy - 8, 6, C.k);
  wax(
    [
      [sx - 20, sy + 16],
      [sx, sy + (v === 'dad' ? 10 : 26)],
      [sx + 20, sy + 16],
    ],
    C.r,
    5,
    1,
  );
  const bird = (x: number, y: number) =>
    wax(
      [
        [x - 22, y - 8],
        [x - 8, y - 14],
        [x, y],
        [x + 10, y - 14],
        [x + 24, y - 7],
      ],
      C.k,
      5,
      1,
    );
  bird(X(w * 0.42), h * 0.13);
  bird(X(w * 0.3), h * 0.18);
  const house = (x: number, s: number) => {
    const y = gy + 4,
      S = 100 * s;
    scrub(x - S * 0.9, y - S * 1.5, S * 1.8, S * 1.4, C.o, 0.3, 14);
    wax(
      [
        [x - S, y],
        [x - S, y - S * 1.6],
        [x + S, y - S * 1.6],
        [x + S, y],
        [x - S, y],
      ],
      C.br,
      9,
    );
    scrub(x - S * 0.7, y - S * 2.4, S * 1.4, S * 0.75, C.r, 0.5, 14);
    wax(
      [
        [x - S * 1.25, y - S * 1.55],
        [x, y - S * 2.65],
        [x + S * 1.25, y - S * 1.55],
        [x - S * 1.25, y - S * 1.55],
      ],
      C.r,
      10,
    );
    wax(
      [
        [x - S * 0.55, y - S * 1.2],
        [x + S * 0.1, y - S * 1.2],
        [x + S * 0.1, y - S * 0.6],
        [x - S * 0.55, y - S * 0.6],
        [x - S * 0.55, y - S * 1.2],
      ],
      C.b,
      7,
      2,
    );
    seg(x - S * 0.22, y - S * 1.2, x - S * 0.22, y - S * 0.6, C.b, 6, 2);
    seg(x - S * 0.55, y - S * 0.9, x + S * 0.1, y - S * 0.9, C.b, 6, 2);
    // дым идёт спиралью
    const cx = x + S * 0.6;
    wax(
      [
        [cx - 12, y - S * 2.1],
        [cx - 12, y - S * 2.7],
        [cx + 14, y - S * 2.7],
        [cx + 14, y - S * 1.9],
      ],
      C.br,
      7,
      2,
    );
    wax(
      Array.from({ length: 17 }, (_, i): Pt => [
        cx + 8 + i * 4 + Math.cos(i * 0.9) * (9 + i),
        y - S * 2.8 - i * 7 + Math.sin(i * 0.9) * (8 + i),
      ]),
      C.gr,
      5,
      1,
    );
  };
  const eyes = (x: number, y: number, d: number, R = 7) => {
    for (const s of [-1, 1]) {
      loop(x + s * d, y, R * 1.7, R * 1.8, C.k, 3.5);
      spot(x + s * d + 2, y + 2, R * 0.7, C.k);
    }
  };
  const man = (x: number, y: number, s: number, o: { coat: string; hat?: string; skirt?: boolean; hair?: string; sad?: boolean }) => {
    const H = y - 150 * s;
    seg(x - 14 * s, y - 56 * s, x - 16 * s, y, C.k, 7);
    seg(x + 14 * s, y - 56 * s, x + 17 * s, y, C.k, 7);
    if (o.skirt) {
      scrub(x - 32 * s, y - 112 * s, 64 * s, 62 * s, o.coat, 0.6, 11);
      wax(
        [
          [x, y - 118 * s],
          [x - 42 * s, y - 46 * s],
          [x + 42 * s, y - 46 * s],
          [x, y - 118 * s],
        ],
        o.coat,
        7,
      );
    } else {
      scrub(x - 24 * s, y - 112 * s, 48 * s, 58 * s, o.coat, 0.6, 11);
      wax(
        [
          [x - 26 * s, y - 114 * s],
          [x + 26 * s, y - 114 * s],
          [x + 24 * s, y - 54 * s],
          [x - 24 * s, y - 54 * s],
          [x - 26 * s, y - 114 * s],
        ],
        o.coat,
        7,
      );
    }
    for (const d of [-1, 1]) {
      seg(x + d * 26 * s, y - 104 * s, x + d * 58 * s, y - 84 * s, C.k, 6);
      for (let i = -1; i <= 1; i++) seg(x + d * 58 * s, y - 84 * s, x + d * 72 * s, y - (84 - i * 9) * s, C.k, 3.5, 1);
    }
    loop(x, H, 28 * s, 29 * s, C.pk, 7);
    spot(x - 9 * s, H - 4 * s, 4.4, C.k);
    spot(x + 9 * s, H - 4 * s, 4.4, C.k);
    wax(
      [
        [x - 10 * s, H + 13 * s],
        [x, H + (o.sad ? 8 : 18) * s],
        [x + 10 * s, H + 13 * s],
      ],
      C.r,
      4,
      1,
    );
    if (o.hair) for (let i = -3; i <= 3; i++) seg(x + i * 7 * s, H - 26 * s, x + i * 11 * s, H - 44 * s, o.hair, 5, 2);
    if (o.hat) {
      seg(x - 34 * s, H - 24 * s, x + 34 * s, H - 24 * s, o.hat, 8, 2);
      scrub(x - 18 * s, H - 50 * s, 36 * s, 24 * s, o.hat, 0.8, 10);
    }
  };
  const picket = roll(r, want, 'fence', v === 'tractor' ? 0.35 : 0.3);
  const boards = () => {
    tags.push('fence');
    const x0 = right ? 0 : w * 0.04;
    for (let i = 0; i < 13; i++) {
      const x = x0 + i * 55 + 14,
        t = r.float(74, 100);
      wax(
        [
          [x, gy + 50],
          [x, gy + 50 - t],
          [x + 17, gy + 28 - t],
          [x + 34, gy + 50 - t],
          [x + 34, gy + 50],
        ],
        C.br,
        8,
        3,
      );
      scrub(x + 5, gy + 56 - t, 24, t - 12, C.o, 0.42, 9);
    }
    seg(x0, gy + 2, w, gy + 4, C.br, 8);
    seg(x0, gy + 32, w, gy + 34, C.br, 8);
  };
  let titles: string[], cap: string, mark: string;
  if (v === 'dad') {
    tags.push('boss');
    if (!picket) house(X(w * 0.2), 0.9);
    const x = X(w * 0.62),
      R = r.float(104, 126),
      y = gy - R - 62;
    man(X(w * 0.36), gy + 14, 0.52, { coat: C.g, hair: C.br, sad: true });
    // папа больше дома
    for (const s of [-1, 1]) {
      seg(x + s * 40, y + R - 6, x + s * 44, gy + 12, C.k, 11);
      scrub(x + s * 48 - 24, gy + 4, 48, 14, C.k, 0.9, 11);
      seg(x + s * R * 0.92, y - 30, x + s * (R + 58), y - 74 + (s > 0 ? 60 : 0), C.k, 10);
      for (let i = -2; i <= 2; i++)
        seg(x + s * (R + 58), y - 74 + (s > 0 ? 60 : 0), x + s * (R + 82), y - 74 + (s > 0 ? 60 : 0) + i * 12, C.k, 5, 1);
    }
    scrub(x - R * 0.7, y - R * 0.7, R * 1.4, R * 1.4, C.p, 0.6, 17);
    loop(x, y, R, R * 0.96, C.k, 9);
    wax(
      [
        [x, y - R + 6],
        [x - 15, y - R + 34],
        [x, y + 20],
        [x + 15, y - R + 34],
        [x, y - R + 6],
      ],
      C.r,
      9,
      2,
    );
    for (let i = 0; i < 3; i++) spot(x, y + 38 + i * 24, 7, C.y);
    for (let i = 0; i < 5; i++) {
      const mx = x + 30 + (i % 3) * 25,
        my = y - 34 + Math.floor(i / 3) * 34;
      wax(
        Array.from({ length: 6 }, (_, q): Pt => [mx + Math.cos(q * 2.513 - 1.57) * 13, my + Math.sin(q * 2.513 - 1.57) * 13]),
        C.y,
        4.5,
        1,
      );
    }
    const H = y - R - 60;
    scrub(x - 46, H - 40, 92, 88, C.pk, 0.45, 15);
    loop(x, H, 66, 64, C.k, 9);
    eyes(x, H - 8, 24, 9);
    seg(x - 48, H - 36, x - 10, H - 24, C.k, 10, 2);
    seg(x + 48, H - 36, x + 10, H - 24, C.k, 10, 2);
    wax(
      [
        [x, H],
        [x + 10, H + 14],
        [x - 2, H + 16],
      ],
      C.r,
      6,
      1,
    );
    wax(
      [
        [x - 30, H + 42],
        [x - 10, H + 28],
        [x + 10, H + 28],
        [x + 30, H + 42],
      ],
      C.r,
      8,
      2,
    );
    for (let i = -1; i <= 1; i++) seg(x + i * 13, H - 62, x + i * 20, H - 92, C.k, 6, 2);
    // печать в руке
    const px = x - R - 82,
      py = y - 96;
    seg(px, py - 28, px, py + 4, C.br, 13, 1);
    scrub(px - 24, py + 6, 48, 14, C.r, 0.9, 11);
    cap = r.pick(['МОЙ ПАПА НАЧАЛЬНИК', 'ДЯДЯ ЦЕНЗОР', 'ОН ВСЁ ЗАПРЕТИЛ', 'ПАПА НА РАБОТЕ ДОБРЫЙ']);
    mark = r.pick(['Папа похож. Родителей в школу', '5. И больше так не рисуй', 'Где мама? Почему печать дома?', '4. Папе не показывать']);
    titles = [
      'Дядя, который не улыбается',
      'Мой папа начальник',
      'Папа больше дома',
      'Семья, неполный доступ',
      'Рисунок с утренника, изъят',
      'Папа принёс работу домой',
    ];
  } else if (v === 'cat') {
    tags.push('cat');
    house(X(w * 0.13), 0.55);
    const x = X(w * 0.6),
      y = gy - 118,
      col = r.pick([C.o, C.gr, C.p]);
    wax(
      [
        [x + 126, y + 26],
        [x + 190, y - 20],
        [x + 170, y - 100],
        [x + 214, y - 150],
      ],
      col,
      20,
      5,
    );
    scrub(x - 116, y - 60, 244, 130, col, 0.6, 19);
    loop(x, y, 138, 78, C.k, 9);
    for (let i = 0; i < 6; i++) seg(x - 60 + i * 34, y - 68, x - 52 + i * 34, y - 14, C.k, 7, 3);
    // лап пять: считал на совесть
    for (let i = 0; i < 5; i++) {
      seg(x - 108 + i * 54, y + 60, x - 110 + i * 54, gy + 14, C.k, 9);
      seg(x - 122 + i * 54, gy + 16, x - 98 + i * 54, gy + 16, C.k, 9, 2);
    }
    const [hx, hy] = [x - 116, y - 108];
    scrub(hx - 58, hy - 50, 116, 104, col, 0.6, 17);
    loop(hx, hy, 80, 70, C.k, 9);
    for (const s of [-1, 1])
      wax(
        [
          [hx + s * 70, hy - 34],
          [hx + s * 66, hy - 116],
          [hx + s * 18, hy - 66],
        ],
        C.k,
        9,
        3,
      );
    eyes(hx, hy - 12, 30, 12);
    spot(hx, hy + 16, 9, C.pk);
    wax(
      [
        [hx - 32, hy + 34],
        [hx - 14, hy + 44],
        [hx, hy + 24],
        [hx + 14, hy + 44],
        [hx + 32, hy + 34],
      ],
      C.r,
      6,
      1,
    );
    for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) seg(hx + s * 36, hy + 20 + i * 5, hx + s * 118, hy + 14 + i * 20, C.k, 4, 2);
    cap = r.pick(['НАШ КОТ ВАСЯ', 'КОТ ОН ВСЁ ЗНАЕТ', 'ЭТО КОТ А НЕ СОБАКА', 'ВАСЯ СЪЕЛ ПРИКАЗ']);
    mark = r.pick(['Лап пять. Пересчитать', '3. У кота нет разрешения', 'Это не кот, а намёк', '4. Хвост вышел за поля']);
    titles = [
      'Кот, который всё знает',
      'Кот о пяти лапах',
      'Вася, подозреваемый',
      'Хвост вышел за поля',
      'Домашнее животное в быту',
      'Не собака, проверено',
    ];
  } else if (v === 'tractor') {
    tags.push('tractor');
    const x = X(w * 0.52),
      y = gy + 10,
      f = right ? 1 : -1,
      T = (a: number, b: number): Pt => [x + a * f, y + b];
    const box = (a: number, b: number, W: number, H: number) => scrub(f > 0 ? x + a : x - a - W, y + b, W, H, C.r, 0.6, 17);
    box(-20, -190, 210, 88);
    wax([T(-30, -200), T(190, -196), T(196, -90), T(-30, -90), T(-30, -200)], C.r, 10);
    box(-150, -330, 120, 230);
    wax([T(-160, -340), T(-24, -340), T(-24, -92), T(-160, -92), T(-160, -340)], C.r, 10);
    wax([T(-136, -314), T(-46, -314), T(-46, -220), T(-136, -220), T(-136, -314)], C.b, 7);
    const m = T(-90, -254);
    loop(m[0], m[1], 27, 27, C.pk, 7);
    spot(m[0] - 8, m[1] - 4, 4, C.k);
    spot(m[0] + 9, m[1] - 4, 4, C.k);
    wax(
      [
        [m[0] - 12, m[1] + 10],
        [m[0], m[1] + 17],
        [m[0] + 12, m[1] + 10],
      ],
      C.r,
      4,
      1,
    );
    wax([T(130, -200), T(130, -284)], C.k, 13);
    for (let i = 0; i < 5; i++) loop(...T(140 + i * 20, -308 - i * 32), 14 + i * 6, 13 + i * 5, C.gr, 6);
    for (const [a, R] of [
      [-96, 88],
      [146, 56],
    ] as const) {
      const q = T(a, -R);
      loop(q[0], q[1], R, R, C.k, 15);
      loop(q[0], q[1], R * 0.45, R * 0.45, C.y, 8);
      for (let i = 0; i < 7; i++)
        wax(
          [
            [q[0], q[1]],
            [q[0] + Math.cos(i * 0.9) * R * 0.85, q[1] + Math.sin(i * 0.9) * R * 0.85],
          ],
          C.gr,
          5,
          2,
        );
    }
    cap = r.pick(['ТРАКТОР ЕДЕТ К МОРЮ', 'Я ВЫРАСТУ И УЕДУ', 'ДРРРР', 'ТРАКТОР БЕЗ ТОРМОЗОВ']);
    mark = r.pick(['Куда это он едет?', '4. Номера не видно', 'Кто разрешил улыбаться?', '3. Нет путевого листа']);
    titles = [
      'Трактор едет к морю',
      'Техника вышла из-под контроля',
      'Тракторист улыбается (почему?)',
      'Без путевого листа',
      'Мечта на двух колёсах',
      'Побег, вид сбоку',
    ];
  } else if (v === 'horse') {
    tags.push('horse');
    const x = X(w * 0.5),
      y = gy - 172,
      f = right ? 1 : -1,
      T = (a: number, b: number): Pt => [x + a * f, y + b];
    for (const a of [-118, -80, 76, 114]) {
      wax([T(a, 40), T(a + r.float(-10, 10), 180)], C.br, 15);
      wax([T(a - 12, 184), T(a + 16, 184)], C.k, 12, 2);
    }
    for (let i = 0; i < 5; i++) wax([T(-150, -30 + i * 5), T(-196 - i * 6, 20 + i * 14), T(-190 + i * 4, 104)], C.k, 8, 6);
    scrub(x - 140, y - 60, 280, 122, C.br, 0.6, 19);
    loop(x, y, 156, 74, C.br, 11);
    scrub(Math.min(T(110, 0)[0], T(186, 0)[0]), y - 170, 76, 150, C.br, 0.6, 18);
    wax([T(98, -44), T(128, -178), T(180, -206)], C.br, 11);
    wax([T(150, -14), T(184, -110)], C.br, 11);
    const q = T(212, -168);
    scrub(q[0] - 56, q[1] - 34, 112, 64, C.br, 0.6, 17);
    loop(q[0], q[1], 72, 42, C.br, 11);
    wax([T(164, -204), T(160, -254), T(188, -212)], C.br, 9, 2);
    loop(...T(196, -178), 12, 12, C.k, 4);
    spot(...T(198, -176), 5, C.k);
    wax([T(240, -152), T(262, -158), T(278, -166)], C.r, 6, 1);
    for (let i = 0; i < 8; i++) wax([T(154 - i * 8, -214 + i * 22), T(120 - i * 9, -200 + i * 24)], C.k, 9, 5);
    man(x - f * 10, y - 26, 0.86, { coat: C.b, hat: C.k });
    cap = r.pick(['ЛОШАДЬ И ВЕЛОСИПЕД', 'ЭТО ДЕДУШКА НА КОНЕ', 'КОНЬ ОЧЕНЬ УСТАЛ', 'И-ГО-ГО']);
    mark = r.pick(['Дедушка не заявлен', 'Где велосипед?', '4. У коня человеческий взгляд', '3. Конь идёт не в ту сторону']);
    titles = [
      'Дедушка на коне, без справки',
      'Конь с человеческим взглядом',
      'Кавалерия, младшая группа',
      'Лошадь несогласная',
      'Конный памятник, 6 лет',
      'Кто на ком едет',
    ];
  } else {
    tags.push('queue');
    // магазин и хвост
    const x = X(w * 0.8),
      f = right ? -1 : 1,
      cols = r.shuffle([C.r, C.g, C.p, C.o, C.b, C.br]);
    scrub(x - 104, gy - 230, 208, 220, C.b, 0.35, 17);
    wax(
      [
        [x - 114, gy],
        [x - 114, gy - 246],
        [x + 114, gy - 246],
        [x + 114, gy],
        [x - 114, gy],
      ],
      C.k,
      10,
    );
    wax(
      [
        [x - 42, gy],
        [x - 42, gy - 140],
        [x + 42, gy - 140],
        [x + 42, gy],
      ],
      C.br,
      9,
    );
    seg(x - 38, gy - 134, x + 38, gy - 8, C.r, 9);
    seg(x + 38, gy - 134, x - 38, gy - 8, C.r, 9);
    say('МАГАЗИН', x, gy - 178, 46, C.r, 200);
    for (let i = 0; i < 5; i++)
      man(x + f * (162 + i * 82), gy + 14 + (i % 2) * 14, i === 2 ? 0.75 : r.float(1.1, 1.35), {
        coat: cols[i]!,
        skirt: i % 2 === 0,
        hat: i % 3 === 1 ? C.k : undefined,
        hair: i % 3 === 1 ? undefined : r.pick([C.br, C.y, C.k]),
        sad: i !== 2,
      });
    // кто-то улетел за тем же, но на шарике
    const q = X(w * 0.36);
    man(q, h * 0.53, 0.55, { coat: C.pk, skirt: true, hair: C.gr });
    seg(q + 34, h * 0.49, q + 52, h * 0.44, C.k, 3, 2);
    scrub(q + 32, h * 0.385, 44, 46, C.r, 0.75, 12);
    loop(q + 54, h * 0.41, 28, 32, C.r, 6);
    cap = r.pick(['МЫ С БАБУШКОЙ СТОИМ', 'ОЧЕРЕДЬ ЗА СЧАСТЬЕМ', 'НАМ НЕ ХВАТИЛО', 'Я ТРЕТИЙ']);
    mark = r.pick(['5. Очень похоже', 'Кто последний?', '4. А за чем стоят?', 'Не было такого. 2']);
    titles = [
      'Мы с бабушкой стоим',
      'Очередь глазами очевидца',
      'Летние каникулы',
      'Я третий',
      'Магазин закрыт на счастье',
      'Как я провёл лето',
    ];
  }
  if (picket && v !== 'queue') boards();
  say(cap, w / 2, h * 0.945, 58, r.pick([C.b, C.r, C.g, C.p]), w - 120);
  // бумага просвечивает сквозь воск
  tex(c, w, h, 'wax', 0.85);
  tex(c, w, h, 'grain', 0.3);
  tex(c, w, h, 'fibre', 0.3);
  // учительница
  at(c, X(w * 0.3), h * 0.31, 1, right ? -0.07 : 0.06, () => {
    const red = '#c4161c';
    text(c, mark, 0, 0, 'hand', 34, red, w * 0.52);
    line(
      c,
      [
        [-120, 13],
        [20, 9],
        [130, 14],
      ],
      al(red, 0.8),
      2.4,
      true,
    );
  });
  vignette(c, w, h, 0.12, '120,90,40');
  return doc(r, titles, ['восковые мелки, 6 лет', 'мелки, альбом, слёзы', 'карандаш и мелок, старшая группа'], tags);
}

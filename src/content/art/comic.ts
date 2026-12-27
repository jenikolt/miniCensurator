// Комикс в три кадра.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { COATS, catSit } from './animals.ts';
import { bossBody, bossHead, look } from './boss.ts';
import { maria, person, queue } from './figures.ts';
import { TAU, at, doc, dot, ell, fill, lin, line, paint, poly, tex, text, vignette } from './kit.ts';
import type { Pt } from './kit.ts';
import { screen } from './paper.ts';

// ─────────── комикс ───────────
type Scene = 'boss' | 'clerk' | 'cat' | 'queue' | 'moon' | 'stairs' | 'door' | 'tractor';
type Frame = [scene: Scene, balloon: string, caption?: string];
const STRIPS: { tags: Tag[]; titles: string[]; f: [Frame, Frame, Frame][] }[] = [
  {
    tags: ['boss', 'face', 'cat'],
    titles: ['Дело о съеденном приказе', 'Мяу под протокол', 'Капитан Циркуляр против кота', 'Вещдок переварен', 'Хвост преступления'],
    f: [
      [
        ['boss', 'Кто съел приказ?', 'УТРО. УПРАВЛЕНИЕ.'],
        ['clerk', 'Ищем. Следы жирные.'],
        ['cat', 'Мяу.', 'ПРИКАЗ БЫЛ С СЕЛЁДКОЙ'],
      ],
      [
        ['clerk', 'У нас завёлся кот', 'ВТОРНИК.'],
        ['boss', 'Кто его утвердил?'],
        ['cat', 'Сам себя', 'И ВЫДАЛ УДОСТОВЕРЕНИЕ'],
      ],
    ],
  },
  {
    tags: ['boss', 'face', 'queue'],
    titles: ['Кто последний', 'Обед навсегда', 'Человек-Очередь, выпуск 1', 'Приключения стоящих', 'Хвост уходит в эпилог'],
    f: [
      [
        ['queue', 'Кто последний?', 'ГДЕ-ТО В КОРИДОРЕ.'],
        ['clerk', 'Я. Уже девятый год'],
        ['boss', 'Обед.', 'КОНЕЦ (ВРЕМЕННО)'],
      ],
      [
        ['queue', 'Что дают?', 'ОЧЕРЕДЬ ОБРАЗОВАЛАСЬ САМА'],
        ['boss', 'А что просят?'],
        ['door', 'Закрыто', 'И ВСЕ ОСТАЛИСЬ ДОВОЛЬНЫ'],
      ],
    ],
  },
  {
    tags: ['boss', 'face', 'moon'],
    titles: ['Ночь в архиве', 'Кто-то думает', 'Тень на резолюции', 'Мысль была, но прошла', 'Ночной дозор канцелярии'],
    f: [
      [
        ['moon', 'Ш-ш-ш...', 'НОЧЬ. АРХИВ.'],
        ['clerk', 'Тут кто-то думает'],
        ['boss', 'Это я. Уже прошло', 'ГОРОД СПИТ СПОКОЙНО'],
      ],
      [
        ['moon', 'Свет горит', 'ПОЛНОЧЬ. ПЯТЫЙ ЭТАЖ.'],
        ['boss', 'Я работаю над собой'],
        ['clerk', 'Себя не нашли', 'ПРОДОЛЖЕНИЕ ЗАПРЕЩЕНО'],
      ],
    ],
  },
  {
    tags: ['boss', 'face', 'stairs'],
    titles: ['Кабинет сорок', 'Лестница в отказ', 'Вверх по инстанции', 'Этаж ниже подвала', 'Человек со справкой'],
    f: [
      [
        ['stairs', 'Где кабинет 40?', 'ДЕНЬ ПЕРВЫЙ.'],
        ['clerk', 'Этажом ниже подвала'],
        ['boss', 'Вы опоздали на вчера', 'ДЕНЬ ТОТ ЖЕ'],
      ],
      [
        ['stairs', 'Я за справкой', 'ШЁЛ ТРЕТИЙ ЧАС ПОДЪЁМА'],
        ['door', 'Войдите. Выйдите'],
        ['boss', 'Справка, что вы были?', 'ЧИТАЙТЕ В СЛЕДУЮЩЕЙ ЖИЗНИ'],
      ],
    ],
  },
];
export function comic(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const fit = STRIPS.filter(s => !want || s.tags.includes(want)),
    S = r.pick(fit.length ? fit : STRIPS),
    F = r.pick(S.f),
    K = '#1a1518',
    skies = r.shuffle([
      ['#e9b83a', '#d9642c'],
      ['#5fa8b0', '#2f6a8a'],
      ['#d9583a', '#8e2430'],
      ['#8ab06a', '#3f7a5a'],
      ['#b892b8', '#5f4a7a'],
    ] as const),
    k = look(
      r,
      { skin: '#f0b888', light: '#fbdcae', shade: '#c0603f', blush: '#e0584a', hair: '#2a2024', line: K, white: '#fdf8ea' },
      { hair: r.pick(['#2a2024', '#8a5a30', '#9a948c']) },
    ),
    coat = r.pick(['#3f6a8a', '#7a3a4a', '#4f7a4a']);
  fill(c, w, h, '#f2e8cf');
  c.lineJoin = c.lineCap = 'round';
  // шапка выпуска
  c.fillStyle = '#c8321f';
  c.fillRect(24, 22, w - 48, 62);
  text(c, r.pick(['КАПИТАН ЦИРКУЛЯР', 'ТАЙНЫ ПРИЁМНОЙ', 'УЖАСЫ КАНЦЕЛЯРИИ']), 42, 71, 'osw', 48, '#fbe9b0', w - 230, 'left');
  text(c, `№ ${r.int(2, 99)}. Цена: молчание`, w - 38, 62, 'mono', 14, '#fbe9b0', 160, 'right');
  const top = 98,
    H = (h - top - 24 - 24) / 3,
    W = w - 48;
  F.forEach(([scene, say, cap], i) => {
    const y = top + i * (H + 12),
      [s0, s1] = scene === 'moon' ? ['#2f4a7a', '#141a34'] : skies[i]!,
      left = i % 2 === 0; // сторона героя
    c.save();
    c.beginPath();
    c.rect(24, y, W, H);
    c.clip();
    c.translate(24, y);
    fill(c, W, H, lin(c, 0, 0, 0, H, s0, s1));
    if (scene === 'boss' || scene === 'cat')
      for (let j = 0; j < 22; j++) {
        const a = (j / 22) * TAU,
          X = W * (left ? 0.28 : 0.72);
        poly(c, [
          [X, H * 0.55],
          [X + Math.cos(a) * 900, H * 0.55 + Math.sin(a) * 900],
          [X + Math.cos(a + 0.12) * 900, H * 0.55 + Math.sin(a + 0.12) * 900],
        ]);
        paint(c, 'rgba(255,240,200,.3)');
      }
    screen(c, W, H, 6, 2.3, 'rgba(26,21,24,.22)');
    const X = W * (left ? 0.27 : 0.73);
    let mouth: Pt = [X + (left ? 110 : -110), H * 0.52];
    if (scene === 'boss')
      at(c, X, H * 0.52, 0.86, left ? 0.04 : -0.04, () => {
        bossBody(c, r, { cloth: '#3a3f52', trim: '#c8321f', ink: K, epaulettes: false }, k);
        bossHead(c, r, k);
      });
    if (scene === 'clerk') {
      c.fillStyle = 'rgba(26,21,24,.28)';
      for (let j = 0; j < 7; j++) c.fillRect((left ? W * 0.52 : 0) + j * 46, H * 0.4, 38, H);
      at(c, X, H * 1.42, 3.5, 0, () => person(c, { coat, dark: K, skin: '#f0b888', hat: 1 }));
      at(c, X, H * 1.42, 3.5, 0, () => {
        for (const s of [-1, 1]) {
          ell(c, s * 3.6, -91.5, 3.2);
          paint(c, '#fdf8ea', K, 0.9);
          dot(c, s * 3.6 + (left ? 0.8 : -0.8), -91.3, 1.1, K);
        }
        for (let q = 0; q < 3; q++) dot(c, (left ? -12 : 12) - q * 2 * (left ? 1 : -1), -98 + q * 6, 1.2, '#bfe0ec', 1.9);
      });
      mouth = [X + (left ? 44 : -44), H * 0.36];
    }
    if (scene === 'cat') {
      c.fillStyle = '#7a4a2a';
      c.fillRect(0, H * 0.84, W, H);
      line(
        c,
        [
          [0, H * 0.84],
          [W, H * 0.84],
        ],
        K,
        4,
      );
      at(c, X, H * 0.88, 2.1, 0, () => catSit(c, COATS[0]!, 0.9));
      for (let j = 0; j < 9; j++)
        at(c, X + r.float(-150, 170), H * r.float(0.87, 0.95), 1, r.float(0, 3), () => {
          poly(c, [
            [-11, -7],
            [8, -9],
            [12, 5],
            [-3, 9],
          ]);
          paint(c, '#fdf8ea', K, 2);
        });
      mouth = [X + (left ? 56 : -56), H * 0.34];
    }
    if (scene === 'queue') {
      c.fillStyle = 'rgba(26,21,24,.35)';
      c.fillRect(0, H * 0.86, W, H);
      queue(
        c,
        r,
        [W * 0.96, H * 0.93],
        [W * 0.05, H * 0.99],
        9,
        1.05,
        1.35,
        ['#c8321f', '#3f6a8a', '#e0a83a', '#4f7a4a', '#7a4a7a'],
        K,
        '#f0b888',
      );
      mouth = [W * 0.6, H * 0.5];
    }
    if (scene === 'moon') {
      dot(c, W * 0.8, H * 0.3, 54, '#f6ecc0');
      maria(c, W * 0.8, H * 0.3, 54);
      for (let j = 0; j < 11; j++) {
        const [bx, bw, bh] = [j * 66 - 10, r.float(50, 74), r.float(H * 0.3, H * 0.62)];
        c.fillStyle = '#12121f';
        c.fillRect(bx, H - bh, bw, bh);
        for (let q = 0; q < 6; q++)
          if (r.chance(0.35)) {
            c.fillStyle = '#f2c43c';
            c.fillRect(bx + 9 + (q % 3) * 17, H - bh + 14 + Math.floor(q / 3) * 26, 9, 13);
          }
      }
      mouth = [W * 0.3, H * 0.74];
    }
    if (scene === 'stairs') {
      for (let j = 0; j < 12; j++) {
        c.fillStyle = j % 2 ? '#e8d8b0' : '#cbb88c';
        c.fillRect(j * 58, H - 18 - j * 17, W, 200);
        line(
          c,
          [
            [j * 58, H],
            [j * 58, H - 18 - j * 17],
            [(j + 1) * 58, H - 18 - j * 17],
          ],
          K,
          3.6,
        );
      }
      at(c, W * 0.12, H - 34, 1.2, 0, () => person(c, { coat, dark: K, skin: '#f0b888', hat: 1, bag: 1 }));
      mouth = [W * 0.16, H * 0.46];
    }
    if (scene === 'door') {
      c.fillStyle = '#6b3f24';
      c.fillRect(X - 74, H * 0.1, 148, H);
      c.strokeStyle = K;
      c.lineWidth = 5;
      c.strokeRect(X - 74, H * 0.1, 148, H);
      for (const q of [0.2, 0.58]) c.strokeRect(X - 52, H * q, 104, H * 0.28);
      dot(c, X + 58, H * 0.56, 8, '#e8b83c');
      c.fillStyle = '#f6ecc8';
      c.fillRect(X - 40, H * 0.13, 80, 25);
      c.strokeRect(X - 40, H * 0.13, 80, 25);
      text(c, '40', X, H * 0.13 + 21, 'osw', 21, K);
      mouth = [X + (left ? 82 : -82), H * 0.5];
    }
    // пузырь со словами
    const bx = W * (scene === 'moon' ? 0.36 : scene === 'queue' ? 0.68 : scene === 'stairs' ? 0.44 : left ? 0.71 : 0.29),
      by = H * (scene === 'queue' ? 0.28 : scene === 'stairs' || scene === 'moon' ? 0.38 : 0.34),
      rows = say.length > 13 ? split(say) : [say],
      size = 38,
      bh = 34 + rows.length * 40;
    c.font = `600 ${size}px Oswald`;
    const bw = Math.min(W * 0.56, Math.max(...rows.map(q => c.measureText(q.toUpperCase()).width)) + 60);
    const bubble = () => {
      ell(c, bx, by, bw * 0.56, bh * 0.62);
    };
    const d = mouth[0] > bx ? 1 : -1;
    poly(c, [[bx + d * 12, by + bh * 0.35], [bx + d * 52, by + bh * 0.3], mouth]);
    paint(c, '#fdf8ea', K, 5);
    bubble();
    paint(c, '#fdf8ea', K, 5);
    poly(c, [
      [bx + d * 13, by + bh * 0.3],
      [bx + d * 49, by + bh * 0.24],
      [mouth[0] - (mouth[0] - bx) * 0.12, mouth[1] - (mouth[1] - by) * 0.12],
    ]);
    paint(c, '#fdf8ea');
    rows.forEach((q, j) => text(c, q.toUpperCase(), bx, by + (j - (rows.length - 1) / 2) * 40 + 13, 'osw', size, K, bw - 26));
    if (cap) {
      const q = 20,
        cw = Math.min(W * 0.8, (c.font = `600 ${q}px Oswald`) && c.measureText(cap).width + 26),
        low = i === 2,
        x = low ? W - cw - 10 : 10,
        Y = low ? H - 42 : 10;
      c.fillStyle = '#f6d878';
      c.fillRect(x, Y, cw, 32);
      c.strokeStyle = K;
      c.lineWidth = 3;
      c.strokeRect(x, Y, cw, 32);
      text(c, cap, x + cw / 2, Y + 24, 'osw', q, K, cw - 14);
    }
    c.restore();
    c.strokeStyle = K;
    c.lineWidth = 5;
    c.strokeRect(24, y, W, H);
  });
  tex(c, w, h, 'grain', 0.7);
  tex(c, w, h, 'fibre', 0.4);
  vignette(c, w, h, 0.2, '120,80,20');
  return doc(r, S.titles, ['комикс, газетная бумага', 'комикс, 3 кадра, мораль изъята', 'офсет, 4 краски, дрянная бумага'], S.tags);

  function split(s: string): string[] {
    const ws = s.split(' ');
    let best = 1,
      gap = 99;
    for (let i = 1; i < ws.length; i++) {
      const d = Math.abs(ws.slice(0, i).join(' ').length - ws.slice(i).join(' ').length);
      if (d < gap) [best, gap] = [i, d];
    }
    return [ws.slice(0, best).join(' '), ws.slice(best).join(' ')];
  }
}

// Ковёр и мозаика.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { COATS, catFace, catWalk, fish, horse, pigeon } from './animals.ts';
import { TONES, bossBody, bossHead, look } from './boss.ts';
import { person, queue, tractor } from './figures.ts';
import {
  at,
  blob,
  canvas,
  doc,
  dot,
  fill,
  jit,
  lin,
  line,
  lit,
  noise,
  paint,
  rgb,
  sampled,
  smooth,
  tex,
  text,
  toHex,
  variant,
  vignette,
} from './kit.ts';
import type { Pal, Pt } from './kit.ts';

// ─────────── ковёр ───────────
const gap = (a: string, b: string) => {
  const [p, q] = [rgb(a), rgb(b)];
  return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]);
};
export function carpet(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      medallion: ['red'],
      queue: ['queue', 'red'],
      cats: ['cat'],
      horses: ['horse', 'red'],
      tractors: ['tractor'],
    }),
    red = v === 'medallion' || v === 'queue' || v === 'horses',
    P: Pal = red
      ? r.pick([
          ['#9e2418', '#5e120f', '#e6d3a4', '#1f2d47', '#d08e2c', '#3f5b4a'],
          ['#ac2f1f', '#24151a', '#ecdcb4', '#2d4a5e', '#d9a23c', '#6b7f4a'],
        ])
      : r.pick([
          ['#24405a', '#14202f', '#e8d9b2', '#a93a26', '#d39a35', '#5d7f78'],
          ['#d8c08a', '#4a2a1c', '#f0e4c4', '#8e2f22', '#2f5560', '#7c8443'],
        ]),
    [A, D, L, X, G, E] = P as [string, string, string, string, string, string],
    K = 11,
    n = 60,
    m = 75,
    ox = (w - n * K) / 2,
    oy = (h - m * K) / 2;
  // стена и бахрома
  fill(c, w, h, lin(c, 0, 0, w, h, '#b9ab8a', '#8f7f62'));
  tex(c, w, h, 'cloud', 0.6, 'overlay');
  c.fillStyle = 'rgba(30,18,8,.4)';
  c.fillRect(ox + 10, oy + 8, n * K + 4, m * K + 14);
  for (let x = ox + 3; x < ox + n * K; x += 6)
    for (const s of [-1, 1])
      line(
        c,
        [
          [x, s < 0 ? oy + 4 : oy + m * K - 4],
          [x + r.float(-5, 5), s < 0 ? oy - 26 + r.float(-6, 8) : oy + m * K + 26 + r.float(-8, 6)],
        ],
        jit(r, '#e2d4b0', 0.16),
        2.6,
      );
  // узор: клеточный автомат ткёт поле и кайму, фигуры вставляет ткачиха
  const rule = r.pick([90, 150, 105, 73, 182]);
  let row = Array.from({ length: 80 }, (_, i) => (i === 29 || i === 30 ? 1 : +r.chance(v === 'medallion' ? 0.14 : 0.05)));
  const web: number[][] = [];
  for (let y = 0; y < 80; y++) {
    web.push(row);
    row = row.map((q, i) => (rule >> (((row[i - 1] ?? 0) << 2) | (q << 1) | (row[i + 1] ?? 0))) & 1);
  }
  const odd = r.int(0, 2);
  const [px] = sampled(n, m, n, m, c => {
    fill(c, n, m, A);
    const block = (x: number, y: number, W: number, H: number, col: string) => {
      c.fillStyle = col;
      c.fillRect(x, y, W, H);
    };
    const field = v === 'medallion';
    for (let y = 0; y < (m + 1) / 2; y++)
      for (let x = 0; x < n / 2; x++)
        if (field && web[y]![x + 14])
          for (const X2 of [x, n - 1 - x]) for (const Y2 of [y, m - 1 - y]) block(X2, Y2, 1, 1, (x + y) % 5 ? D : G);
    if (field) {
      const dia = (R: number, col: string) => {
        for (let y = -R; y <= R; y++) block(n / 2 - (R - Math.abs(y)) * 0.72, 37 + y, (R - Math.abs(y)) * 1.44, 1, col);
      };
      dia(26, D);
      dia(24, L);
      dia(21, X);
      dia(15, G);
      dia(12, A);
      dia(7, L);
      dia(4, D);
    } else {
      const reg = v === 'queue' ? 3 : 4,
        H = (m - 18) / reg;
      for (let i = 0; i < reg; i++) {
        const y0 = 9 + i * H,
          b = y0 + H - 2.4,
          flip = i % 2 === 1;
        block(8, y0, n - 16, H, [A, X, A, X][i]!);
        for (let x = 8; x < n - 8; x += 2) block(x, y0 + H - 1, 1, 1, G);
        block(8, y0 + H, n - 16, 1, D);
        const bg = [A, X, A, X][i]!,
          far = (k: number) => [...P].sort((a, b) => gap(b, bg) - gap(a, bg))[k]!;
        const put = (x: number, s: number, fn: () => void, f = flip) => at(c, x, b, s, 0, fn, f);
        if (v === 'queue')
          for (let k = 0; k < 5; k++)
            put(
              12.5 + k * 8.8,
              0.155,
              () => person(c, { coat: [L, G, E, L, G][(k + i) % 5]!, dark: D, skin: L, hat: (k + i) % 4, bag: k % 3, thin: 1.15 }),
              i === odd && k === 3 ? !flip : flip,
            );
        if (v === 'cats') for (let k = 0; k < 2; k++) put(20 + k * 20, 0.13, () => catWalk(c, far(k), bg), i === odd && k ? !flip : flip);
        if (v === 'horses')
          for (let k = 0; k < 2; k++)
            put(19 + k * 21, 0.105, () => horse(c, i % 2 ? 'gallop' : 'stand', far(k), far(k)), i === odd && k ? !flip : flip);
        if (v === 'tractors')
          for (let k = 0; k < 2; k++)
            put(20 + k * 21, 0.108, () => tractor(c, { body: far(1), dark: far(0), hub: far(2), glass: bg }), flip);
      }
    }
    // кайма
    for (const [q, col] of [
      [0, D],
      [1, L],
      [2, X],
      [6, L],
      [7, D],
    ] as const) {
      const T = q === 2 ? 4 : 1;
      block(q, q, n - 2 * q, T, col);
      block(q, m - q - T, n - 2 * q, T, col);
      block(q, q, T, m - 2 * q, col);
      block(n - q - T, q, T, m - 2 * q, col);
    }
    for (let i = 0; i < 18; i++) {
      const s = 4 + i * 3.06;
      for (const Y of [2, m - 6]) {
        block(Math.round(s) + 1, Y + 1, 1, 2, G);
        block(Math.round(s), Y + 1.5 - (i % 2) * 0.5, 3, 1, L);
      }
    }
    for (let i = 0; i < 22; i++)
      for (const X2 of [2, n - 6]) {
        block(X2 + 1, Math.round(5 + i * 3), 2, 1, i % 2 ? G : L);
        block(X2 + 1, Math.round(6 + i * 3), 1, 1, L);
      }
  });
  const pal = P.map(rgb),
    near = (p: readonly number[]) => {
      let b = 0,
        bd = 1e9;
      pal.forEach((q, i) => {
        const d = (q[0] - p[0]!) ** 2 + (q[1] - p[1]!) ** 2 + (q[2] - p[2]!) ** 2;
        if (d < bd) [b, bd] = [i, d];
      });
      return b;
    };
  for (let y = 0; y < m; y++) {
    const fade = r.float(-0.1, 0.09); // партия шерсти
    for (let x = 0; x < n;) {
      const k = near(px(x, y));
      let e = x + 1;
      while (e < n && e - x < 9 && near(px(e, y)) === k) e++;
      c.fillStyle = lit(P[k]!, fade + r.float(-0.05, 0.05));
      c.fillRect(ox + x * K, oy + y * K, (e - x) * K + 0.5, K + 0.5);
      x = e;
    }
  }
  // петли
  const [knot, q] = canvas(K, K);
  for (const s of [0, 1]) {
    line(
      q,
      [
        [s ? K : 0, 1.5],
        [K / 2, K - 1.5],
      ],
      'rgba(255,240,210,.24)',
      2.4,
    );
    line(
      q,
      [
        [s ? K : 0, 4.5],
        [K / 2, K + 1.5],
      ],
      'rgba(10,4,0,.34)',
      1.8,
    );
  }
  const pat = c.createPattern(knot, 'repeat')!;
  pat.setTransform(new DOMMatrix().translate(ox, oy));
  c.fillStyle = pat;
  c.fillRect(ox, oy, n * K, m * K);
  // моль и потёртость
  for (let i = 0; i < 3; i++) {
    smooth(c, blob(r, r.float(120, w - 120), r.float(120, h - 120), r.float(9, 20), r.float(7, 15), 0.3, 9));
    paint(c, 'rgba(196,180,142,.75)', 'rgba(40,20,8,.5)', 2.5);
  }
  tex(c, w, h, 'cloud', 0.55, 'overlay', 1.3);
  vignette(c, w, h, 0.32);
  const titles = {
    medallion: ['Ковёр с умыслом', 'Узор, похожий на что-то', 'Орнамент (шифр?)', 'Висит, значит надо', 'Пыль под узором', 'Ромб в законе'],
    queue: [
      'Гобелен «Очередь»',
      'Вы не стояли',
      'Один смотрит не туда',
      'Стояние, ручная работа',
      'Последний где?',
      'Живая очередь, шерсть',
    ],
    cats: ['Коты идут по инстанциям', 'Один кот против', 'Шерсть о шерсти', 'Восемь котов и мнение', 'Ковёр, который линяет'],
    horses: ['Конница на стене', 'Один конь передумал', 'Табун, утверждённый образец', 'Кони без всадников и планов', 'Скачут, пока висят'],
    tractors: ['Ковёр-трактор', 'Пахота по шерсти', 'Вязаная техника', 'Восемь тракторов, запчастей нет', 'Посевная над диваном'],
  }[v];
  return doc(
    r,
    titles,
    ['шерсть, 41 узел на мнение', 'ворс, ручная работа', 'ткачество, без умысла'],
    [red && 'red', v === 'queue' && 'queue', v === 'cats' && 'cat', v === 'horses' && 'horse', v === 'tractors' && 'tractor'],
  );
}

// ─────────── мозаика ───────────
export function mosaic(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { boss: ['boss', 'face'], cat: ['cat', 'fish'], fish: ['fish'], pigeon: ['pigeon', 'sun'] }),
    K = 12,
    n = Math.ceil(w / K),
    m = Math.ceil(h / K),
    gold = ['#c99a35', '#d9b050', '#b98524', '#e3c270'],
    bg =
      v === 'boss' || v === 'pigeon'
        ? gold
        : v === 'fish'
          ? ['#2c6472', '#3a7d86', '#245362', '#4c949a']
          : ['#e4d8ba', '#d9caa6', '#ece2c8', '#cfbd96'],
    mark = v === 'boss' || v === 'pigeon' ? '#cda03c' : v === 'fish' ? '#33707c' : '#e0d3b2',
    M = rgb(mark);
  const [px] = sampled(n, m, w, h, c => {
    fill(c, w, h, mark);
    if (v === 'boss') {
      const k = look(r, TONES.oil, { brow: 1, glasses: false });
      at(c, w / 2, h * 0.44, 1.62, 0, () => {
        bossBody(c, r, { cloth: r.pick(['#35506b', '#5b2430', '#38513c']), trim: '#a8281c', ink: '#0d0808', epaulettes: true }, k);
        bossHead(c, r, k);
        // лавровый венок из скрепок
        for (const s of [-1, 1])
          for (let i = 0; i < 7; i++)
            dot(c, s * (12 + i * 13), -124 + i * i * 1.7, 16, i % 2 ? '#3f7048' : '#6fa05a', 8, s * (0.2 + i * 0.16));
      });
    } else if (v === 'cat') {
      const k = r.pick(COATS.slice(0, 3));
      at(c, w / 2, h * 0.44, 4.4, 0, () => catFace(c, k, 0.8, '#0d0808'));
      at(c, w / 2, h * 0.82, 1.9, 0, () => fish(c, { scales: false, col: '#4f8a9a', dark: '#1c3c4c', ink: '#0d0808' }));
    } else if (v === 'fish') {
      for (let i = 0; i < 4; i++)
        at(
          c,
          w * (0.5 + (i % 2 ? 0.08 : -0.06)),
          h * (0.2 + i * 0.2),
          2.3,
          r.float(-0.1, 0.1),
          () =>
            fish(c, {
              scales: false,
              ...[
                { col: '#d9803a', dark: '#8a3218', belly: '#f3dda8' },
                { col: '#c9c3b0', dark: '#5b6470' },
              ][i % 2]!,
              ink: '#0f1a22',
              sad: true,
            }),
          i !== 2,
        );
    } else {
      dot(c, w * 0.72, h * 0.24, 118, '#f2e6b4');
      dot(c, w * 0.72, h * 0.24, 96, '#c8401f');
      at(c, w * 0.5, h * 0.84, 6.6, 0, () => pigeon(c, '#aab4bd', '#2f3a4a', '#3f8a72', '#c8401f', '#b5402a'));
      c.fillStyle = '#6b2a1e';
      c.fillRect(0, h * 0.84, w, h * 0.16);
      for (let x = 0; x < w; x += 72) {
        c.fillStyle = '#e4d8ba';
        c.fillRect(x, h * 0.89, 36, 36);
      }
    }
    // рамка меандром
    for (let i = 0; i < 2; i++) {
      c.strokeStyle = i ? '#e9dcb8' : '#5a1f1a';
      c.lineWidth = i ? 12 : 36;
      c.strokeRect(18, 18, w - 36, h - 36);
    }
  });
  fill(c, w, h, '#8a7d68');
  tex(c, w, h, 'grain', 1);
  const hole: Pt = v === 'boss' ? [w * r.pick([0.2, 0.8]), h * 0.8] : [w * r.pick([0.18, 0.82]), h * r.pick([0.2, 0.8])],
    hr = r.float(46, 74),
    fix: Pt = [w - hole[0], h - hole[1] + 20],
    f = noise(r);
  for (let y = 0; y < m; y++)
    for (let x = 0; x < n; x++) {
      const X = x * K,
        Y = y * K + Math.sin(x * 0.17 + y * 0.05) * 3.4;
      if (Math.hypot(X - hole[0], Y - hole[1]) < hr * (0.75 + 0.5 * f(X / 24, Y / 24))) continue;
      const p = px(x, y);
      let col: string;
      if (Math.abs(p[0] - M[0]) + Math.abs(p[1] - M[1]) + Math.abs(p[2] - M[2]) < 9) col = jit(r, r.pick(bg), 0.13);
      else col = lit(toHex(p), r.float(-0.16, 0.14));
      const j = () => r.float(0.4, 2.1);
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(X + j(), Y + j());
      c.lineTo(X + K - j(), Y + j());
      c.lineTo(X + K - j(), Y + K - j());
      c.lineTo(X + j(), Y + K - j());
      c.fill();
    }
  // утрата залатана тем, что было на складе
  if (r.chance(0.6)) {
    at(c, fix[0], fix[1], 1, -0.06, () => {
      for (let i = 0; i < 6; i++) {
        const x = (i % 2) * 58 - 58,
          y = Math.floor(i / 2) * 58 - 87;
        c.fillStyle = lin(c, x, y, x + 54, y + 54, '#f7f6ef', '#d9dcd6');
        c.fillRect(x, y, 54, 54);
        c.fillStyle = 'rgba(255,255,255,.7)';
        c.fillRect(x + 5, y + 5, 30, 4);
      }
      text(c, 'инв. № 3', -2, 78, 'hand', 22, '#33302a');
    });
  }
  c.save();
  c.globalCompositeOperation = 'overlay';
  fill(c, w, h, lin(c, 0, 0, w, h, 'rgba(255,240,200,.45)', 'rgba(255,240,200,0)', 'rgba(20,10,30,.45)'));
  c.restore();
  tex(c, w, h, 'cloud', 0.5, 'overlay');
  tex(c, w, h, 'grain', 0.5);
  vignette(c, w, h, 0.25);
  const titles = {
    boss: [
      'Начальник, 4500 кусочков',
      'Собран по указанию',
      'Правитель санузла',
      'Лик ответственного лица',
      'Складывался годами',
      'Держится на цементе',
    ],
    cat: ['Кот из бани', 'Осторожно, добрый кот', 'Кот, найден при ремонте', 'Хозяин термы', 'Рыба была приложена', 'Смотрит на входящих'],
    fish: ['Дно бассейна, рыбный день', 'Четыре рыбы против течения', 'Рыбы ждут воды', 'Меню, вид из воды', 'Одна плывёт не туда'],
    pigeon: ['Голубь и светило', 'Птица с допуском', 'Голубь, крупный план', 'Прилетел, остался навсегда', 'Вестник без вестей'],
  }[v];
  return doc(
    r,
    titles,
    ['мозаика, смальта, цемент', 'мозаика, III век или ремонт', 'камень, стекло, терпение'],
    v === 'boss' ? ['boss', 'face'] : v === 'cat' ? ['cat', 'fish'] : v === 'fish' ? ['fish'] : ['pigeon', 'sun'],
  );
}

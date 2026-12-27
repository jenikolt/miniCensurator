// Абстракции.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { catWalk } from './animals.ts';
import {
  TAU,
  al,
  at,
  blob,
  dab,
  doc,
  dot,
  ell,
  fill,
  jit,
  limb,
  lin,
  line,
  lit,
  noise,
  oil,
  paint,
  poly,
  rad,
  ring,
  roll,
  shaky,
  sheet,
  smooth,
  tex,
  variant,
  vignette,
} from './kit.ts';
import type { Pal, Pt } from './kit.ts';

/** Плоскость, написанная вручную: край неровный, тон гуляет, у кромки просвет грунта. */
function plane(c: Ctx, r: Rng, pts: readonly Pt[], col: string): void {
  const round = pts.length > 8,
    p = round ? pts : shaky(r, [...pts, pts[0]!], 1.4, 90),
    path = round ? smooth : poly;
  path(
    c,
    p.map(([x, y]): Pt => [x + 4, y + 5]),
  );
  c.fillStyle = 'rgba(60,40,20,.13)';
  c.fill();
  path(c, p);
  const [a, b] = [pts[0]!, pts[round ? pts.length >> 1 : 2]!];
  paint(c, lin(c, a[0], a[1], b[0], b[1], lit(col, 0.12), col, lit(col, -0.14)), lit(col, -0.35, 0.5), 1.6);
  c.save();
  c.clip();
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]),
    t = r.float(-0.2, 0.2);
  for (let i = 0, n = Math.min(40, 6 + L / 14); i < n; i++) {
    const k = r.next(),
      q = r.next();
    dab(c, r, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * q, t, L * 0.4, r.float(6, 15), col, 0.35);
  }
  c.restore();
}
const bar = (x: number, y: number, w: number, h: number): Pt[] => [
  [x - w / 2, y - h / 2],
  [x + w / 2, y - h / 2 + 2],
  [x + w / 2 - 1, y + h / 2],
  [x - w / 2, y + h / 2 - 1],
];

export function suprematism(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { flight: ['squares', 'circles'], exit: ['squares'], red: ['red', 'squares'], cross: ['squares', 'circles'] }),
    P = r.pick([
      ['#1b1917', '#b52a1e', '#d9a02b', '#2b4f78', '#5d6f52'],
      ['#231f20', '#c1432a', '#3d6d72', '#d8b04a', '#7a3a4c'],
      ['#17181c', '#a62a2a', '#e0b03a', '#54708c', '#c98f86'],
    ]),
    tags = new Set<Tag>(['squares']),
    ground = r.pick(['#ece5d4', '#e8e2d6', '#efe6cf']);
  fill(c, w, h, ground);
  tex(c, w, h, 'cloud', 0.4, 'overlay', 1.5);
  const disc = (x: number, y: number, R: number, col: string) => {
    plane(c, r, ring(x, y, R, R, 22).slice(0, -1), col);
    tags.add('circles');
  };
  let titles: string[];
  if (v === 'exit') {
    // квадрат вышел: остался невыцветший след и дорожка
    const S = w * 0.52,
      x = w * 0.42,
      y = h * 0.37;
    at(c, x, y, 1, -0.02, () => {
      poly(c, bar(0, 0, S, S));
      paint(c, '#faf6ea', 'rgba(110,90,60,.55)', 2);
      for (let i = 0; i < 26; i++)
        line(
          c,
          [
            [-S / 2 + r.float(-6, 10), r.float(-S, S) / 2],
            [-S / 2 + r.float(4, 26), r.float(-S, S) / 2],
          ],
          'rgba(30,25,20,.35)',
          r.float(0.6, 2),
        );
      dot(c, 0, -S * 0.56, 4, '#3a2f28');
    });
    for (let i = 0; i < 7; i++) {
      const t = i / 6;
      at(c, w * (0.55 + t * 0.2), h * (0.64 + t * 0.13), 1, 0.35 + i * 0.3, () => plane(c, r, bar(0, 0, 10, 10), '#8d8475'));
    }
    at(c, w * 0.82, h * 0.86, 1, 0.42, () => plane(c, r, bar(0, 0, 118, 118), P[0]!));
    at(c, w * 0.12, h * 0.86, 1, -0.3, () => plane(c, r, bar(0, 0, 150, 12), P[1]!));
    titles = [
      'Чёрный квадрат ушёл',
      'Квадрат вышел покурить',
      'Место, где была мысль',
      'Самоотвод квадрата',
      'Квадрат на больничном',
      'Изъято до вас',
    ];
  } else if (v === 'red') {
    tags.add('red');
    at(c, w * 0.5, h * 0.44, 1, r.float(-0.07, 0.07), () =>
      plane(c, r, bar(0, 0, w * 0.84, w * 0.88), r.pick(['#b3261b', '#bb2f1f', '#a8241f'])),
    );
    at(c, w * 0.3, h * 0.27, 1, 0.12, () => plane(c, r, bar(0, 0, 74, 74), P[0]!));
    at(c, w * 0.62, h * 0.9, 1, -0.12, () => plane(c, r, bar(0, 0, w * 0.6, 16), P[0]!));
    at(c, w * 0.17, h * 0.93, 1, 0.5, () => plane(c, r, bar(0, 0, 26, 26), P[2]!));
    titles = [
      'Красное заняло всё место',
      'Квадрат покраснел и молчит',
      'Чёрное просит слова',
      'Большое совещание, вид сверху',
      'Стыд, 84 на 88',
      'Один воздержался',
    ];
  } else if (v === 'cross') {
    at(c, w * 0.5, h * 0.45, 1, r.float(-0.05, 0.05), () => {
      plane(c, r, bar(0, 0, w * 0.27, h * 0.72), P[0]!);
      plane(c, r, bar(0, -h * 0.05, w * 0.78, w * 0.25), r.pick([P[1]!, P[3]!]));
      plane(c, r, bar(w * 0.25, h * 0.25, 84, 84), P[2]!);
    });
    if (roll(r, want, 'circles', 0.6)) disc(w * 0.2, h * 0.81, 46, P[1]!);
    titles = [
      'Перекрёсток без регулировщика',
      'Два мнения в одной комнате',
      'Крест-накрест, как забито',
      'Балка и её последствия',
      'Поперёк руководства',
      'Сошлись и стоят',
    ];
  } else {
    const a = r.float(-0.85, -0.4) * (r.chance(0.5) ? 1 : -1);
    if (roll(r, want, 'circles', 0.65)) disc(w * (a < 0 ? 0.24 : 0.76), h * 0.2, r.float(58, 96), P[r.int(0, 3)]!);
    at(c, w * 0.5, h * 0.5, 1, a, () => {
      plane(c, r, bar(0, 0, w * 0.96, 128), P[0]!);
      plane(c, r, bar(w * 0.1, -134, w * 0.6, 62), P[1]!);
      plane(c, r, bar(-w * 0.13, 118, w * 0.45, 40), P[3]!);
      plane(c, r, bar(-w * 0.35, 26, 104, 104), P[2]!);
      for (let i = 0; i < 6; i++)
        plane(c, r, bar(w * r.float(-0.3, 0.36), -196 - i * 22, w * r.float(0.12, 0.4), r.float(5, 13)), r.pick(P));
      for (let i = 0; i < 5; i++) plane(c, r, bar(w * 0.05 + i * 46, 178 + (i % 2) * 14, 27, 27), P[i % 5]!);
      plane(
        c,
        r,
        [
          [w * 0.32, 96],
          [w * 0.52, 190],
          [w * 0.25, 214],
          [w * 0.3, 160],
        ],
        P[4]!,
      );
    });
    titles = [
      'Композиция № 7, без уважения',
      'Белым по начальству',
      'Супрематический обед',
      'Доска почёта, вид в падении',
      'Отдел летит на юг',
      'Бумаги покидают стол',
    ];
  }
  oil(c, w, h, r, { cracks: 0.55, brush: 0.3, dark: 0.16 });
  return doc(r, titles, ['супрематизм, холст, масло', 'холст, масло, линейка', 'беспредметность, масло'], tags);
}

const GOUACHE: Pal[] = [
  ['#e8d6ae', '#c94f33', '#24476b', '#e3a63a', '#6b8f7b', '#8a3d58', '#1f2430'],
  ['#efdcc0', '#d1495b', '#1d7a86', '#edae49', '#3b3f58', '#90a959', '#8f3b2e'],
  ['#e6dcc6', '#2d3a5e', '#93b7be', '#e0a458', '#a44a3f', '#5d2e46', '#5f7a4f'],
];
export function circles(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { grid: ['squares'], cosmos: [], vote: ['red'] }),
    P = r.pick(GOUACHE),
    tags = new Set<Tag>(['circles']);
  /** Кольцо гуаши: подсохший край темнее середины. */
  const wash = (x: number, y: number, R: number, col: string, a = 1) => {
    smooth(c, blob(r, x, y, R, R * r.float(0.95, 1.04), 0.035, 12));
    c.globalAlpha = a;
    paint(c, rad(c, x, y, R * 0.2, R, lit(col, 0.12), [0.8, col], [1, lit(col, -0.2)]), lit(col, -0.3, 0.55), 1.8);
    c.globalAlpha = 1;
  };
  let titles: string[];
  if (v === 'grid') {
    tags.add('squares');
    sheet(c, w, h, r, '#e9dcc0', 0.3);
    const n = r.int(3, 4),
      m = n + 1,
      S = Math.min((w - 40) / n, (h - 40) / m),
      ox = (w - S * n) / 2,
      oy = (h - S * m) / 2,
      rebel = r.int(1, n * m - 2);
    for (let i = 0; i < n * m; i++) {
      const X = ox + (i % n) * S,
        Y = oy + Math.floor(i / n) * S,
        cs = r.shuffle(P);
      poly(
        c,
        shaky(
          r,
          [
            [X + 5, Y + 5],
            [X + S - 5, Y + 5],
            [X + S - 5, Y + S - 5],
            [X + 5, Y + S - 5],
            [X + 5, Y + 5],
          ],
          2,
          S,
        ),
      );
      paint(c, lin(c, X, Y, X + S, Y + S, lit(cs[0]!, 0.1), lit(cs[0]!, -0.1)));
      const cx = X + S / 2,
        cy = Y + S / 2;
      if (i === rebel) {
        // один отвернулся
        wash(cx, cy, S * 0.42, cs[1]!);
        wash(cx + S * 0.2, cy + S * 0.16, S * 0.16, cs[2]!);
        continue;
      }
      const k = r.int(3, 5);
      for (let j = 0; j < k; j++) wash(cx + r.float(-4, 4), cy + r.float(-4, 4), S * 0.45 * (1 - j / k), cs[(j + 1) % cs.length]!);
    }
    titles = [
      'Глаза коллектива',
      `Мнений: ${n * m}, лишних: 1`,
      'Собрание жильцов',
      'Мишени, выданные под роспись',
      'Кто-то отвернулся',
      'Пуговицы на учёте',
    ];
  } else if (v === 'vote') {
    tags.add('red');
    fill(c, w, h, lin(c, 0, 0, w, h, '#b83424', '#a32419'));
    const S = w / 6;
    let odd = r.int(8, 20);
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 6; x++) {
        const X = (x + 0.5) * S,
          Y = (y + 0.5) * (h / 8);
        if (odd-- === 0) wash(X + 9, Y - 7, S * 0.34, '#1c1a1c');
        else wash(X, Y, S * 0.36, r.pick(['#ecdcb6', '#e8d3a6', '#f0e4c6']));
      }
    titles = [
      'Единогласно (почти)',
      'Сорок семь за',
      'Найдите несогласного',
      'Протокол голосования',
      'Воздержался и заметен',
      'Кнопки «да»',
    ];
  } else {
    const dark = r.chance(0.55);
    fill(c, w, h, dark ? rad(c, w * 0.5, h * 0.45, 40, h * 0.7, '#3a3040', '#17141c') : '#e7dbbe');
    tex(c, w, h, 'cloud', 0.6, 'overlay', 1.4);
    const ink = dark ? '#eadfc4' : '#1f1b1c',
      big: Pt = [w * r.float(0.36, 0.6), h * r.float(0.3, 0.42)];
    dot(c, big[0], big[1], 250, rad(c, big[0], big[1], 130, 250, al(P[1]!, 0.55), al(P[1]!, 0)));
    wash(big[0], big[1], 165, r.pick([P[2]!, P[5]!, '#1b191d']));
    wash(big[0] - 18, big[1] - 14, 96, P[1]!, 0.92);
    wash(big[0] + 6, big[1] + 10, 40, P[3]!);
    c.save();
    c.globalCompositeOperation = dark ? 'screen' : 'multiply';
    for (let i = 0; i < 12; i++) wash(r.float(40, w - 40), r.float(40, h - 40), r.float(22, 105), r.pick(P), r.float(0.4, 0.8));
    c.restore();
    for (let i = 0; i < 13; i++) {
      const [x, y, R] = [r.float(60, w - 60), r.float(60, h - 60), r.float(6, 26)];
      wash(x, y, R, r.pick(P));
      if (r.chance(0.5)) paint(c, null, ink, 2);
    }
    // хорды и дуги связывают всё в сплетню
    for (let i = 0; i < 9; i++) {
      const a = r.float(-0.9, 0.4),
        x = r.float(0, w * 0.6),
        y = r.float(h * 0.2, h);
      line(
        c,
        [
          [x, y],
          [x + Math.cos(a) * 340, y + Math.sin(a) * 340],
        ],
        al(ink, 0.8),
        r.float(1, 4),
      );
    }
    for (let i = 0; i < 5; i++) {
      c.beginPath();
      c.arc(r.float(80, w - 80), r.float(120, h - 80), r.float(50, 160), r.float(0, 4), r.float(4.4, 6));
      paint(c, null, al(ink, 0.85), r.float(1.5, 5));
    }
    titles = [
      'Космос, вид из бухгалтерии',
      'Слухи распространяются кругами',
      'Планёрка планет',
      'Круг лиц, неустановленный',
      'Центр внимания смещён',
      'Сферы влияния, уточняются',
    ];
  }
  tex(c, w, h, 'fibre', 0.35);
  tex(c, w, h, 'grain', 0.5);
  vignette(c, w, h, 0.18);
  return doc(r, titles, ['абстракция, гуашь', 'гуашь, картон, циркуль', 'круги, бумага, упорство'], tags);
}

export function grid(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { classic: ['squares'], fallen: ['squares'], traffic: ['squares'], alarm: ['squares', 'red'] }),
    white = ['#efe9db', '#ebe4d3', '#f2ecdf', '#e6e0d0'],
    hot = v === 'alarm' ? ['#bd2a1c', '#c43422', '#a92318', '#b92c1f'] : ['#c1301f', '#24508f', '#e3b52c'],
    tags = new Set<Tag>(['squares']);
  if (v === 'alarm') tags.add('red');
  fill(c, w, h, '#efe9db');
  const cells: [number, number, number, number][] = [];
  if (v === 'traffic') {
    // улицы из клеточек
    const u = 20,
      xs = r.sample([3, 7, 10, 15, 19, 24, 28, 32], 5),
      ys = r.sample([3, 8, 12, 17, 23, 28, 34, 39, 42], 6);
    const lane = (vert: boolean, k: number) => {
      for (let i = 0; i < 46; i++) {
        const col = r.pick(['#e3b52c', '#e3b52c', '#e3b52c', '#c1301f', '#24508f', '#d9d2c0']);
        plane1(vert ? k * u : i * u, vert ? i * u : k * u, u, u, col);
      }
    };
    const plane1 = (x: number, y: number, W: number, H: number, col: string) => {
      c.fillStyle = jit(r, col, 0.07);
      c.fillRect(x + r.float(-0.8, 0.8), y + r.float(-0.8, 0.8), W + 1, H + 1);
    };
    ys.forEach(y => lane(false, y));
    xs.forEach(x => lane(true, x));
    for (let i = 0; i < 9; i++) {
      const [x, y] = [r.pick(xs) * u + u, r.pick(ys) * u + u],
        [W, H] = [u * r.int(2, 4), u * r.int(2, 5)];
      plane1(x, y, W, H, r.pick(hot));
      plane1(x + u * 0.7, y + u * 0.7, W - u * 1.4, H - u * 1.4, r.pick(['#d9d2c0', '#e3b52c', '#efe9db']));
    }
  } else {
    const cut = (x: number, y: number, W: number, H: number, d: number): void => {
      if (d && Math.max(W, H) > 150 && (d > 3 || r.chance(0.7))) {
        const k = r.pick([0.3, 0.38, 0.62, 0.7]);
        if (W > H * 0.9) {
          cut(x, y, W * k, H, d - 1);
          cut(x + W * k, y, W * (1 - k), H, d - 1);
        } else {
          cut(x, y, W, H * k, d - 1);
          cut(x, y + H * k, W, H * (1 - k), d - 1);
        }
      } else cells.push([x, y, W, H]);
    };
    cut(0, 0, w, h, 5);
    const order = r.shuffle(cells.map((_, i) => i)),
      bright = new Set(order.slice(0, v === 'alarm' ? Math.ceil(cells.length * 0.75) : r.int(4, 6)));
    let k = 0,
      reds = 0;
    const gone =
      v === 'fallen'
        ? (order.find(i => bright.has(i) && cells[i]![2] < 330 && cells[i]![3] < 330 && cells[i]![1] < h * 0.6) ?? order[0]!)
        : -1;
    cells.forEach(([x, y, W, H], i) => {
      const col = i === gone ? '#cfc5ae' : bright.has(i) ? hot[k++ % hot.length]! : r.pick(white);
      if (col === '#c1301f') reds += W * H;
      c.fillStyle = lin(c, x, y, x + W * 0.3, y + H, lit(col, 0.06), lit(col, -0.05));
      c.fillRect(x, y, W, H);
      for (let j = 0; j < 9; j++)
        line(
          c,
          [
            [x + 8, y + r.float(8, H - 8)],
            [x + W - 8, y + r.float(8, H - 8)],
          ],
          lit(col, r.float(-0.12, 0.12), 0.2),
          r.float(6, 18),
        );
    });
    for (const [x, y, W, H] of cells) {
      if (y > 1)
        line(
          c,
          shaky(
            r,
            [
              [x - 5, y],
              [x + W + 5, y],
            ],
            0.8,
            90,
          ),
          '#191615',
          12 + ((x + y) % 3) * 3,
        );
      if (x > 1)
        line(
          c,
          shaky(
            r,
            [
              [x, y - 5],
              [x, y + H + 5],
            ],
            0.8,
            90,
          ),
          '#191615',
          12 + ((x + y) % 3) * 3,
        );
    }
    if (reds > w * h * 0.38) tags.add('red');
    if (gone >= 0) {
      const [x, y, W, H] = cells[gone]!,
        S = Math.min(W, H, 210);
      for (const q of [0.3, 0.7])
        line(
          c,
          [
            [x + W * q, y + H * 0.35],
            [x + W * 0.5, y + H - 6],
          ],
          'rgba(60,45,30,.25)',
          2,
        );
      at(c, Math.max(150, Math.min(w - 150, x + W / 2)), h - S * 0.62, 1, r.pick([-0.32, 0.27]), () => {
        c.fillStyle = 'rgba(30,20,10,.28)';
        c.fillRect(-S / 2 + 12, -S / 2 + 14, S, S);
        c.fillStyle = hot[0]!;
        c.fillRect(-S / 2, -S / 2, S, S);
        c.lineWidth = 12;
        c.strokeStyle = '#191615';
        c.strokeRect(-S / 2, -S / 2, S, S);
      });
    }
  }
  oil(c, w, h, r, { cracks: 0.6, brush: 0.26, dark: 0.16 });
  const titles = {
    classic: [
      'План эвакуации совести',
      'Коммуналка, вид сверху',
      'Решётка (намёк?)',
      'Окно в никуда',
      'Распределение жилплощади',
      'Порядок до проверки',
    ],
    fallen: [
      'Одна клетка не выдержала',
      'Квадрат сдал позиции',
      'Кадровая перестановка',
      'Вакансия',
      'Выпал из структуры',
      'Крепёж не согласовали',
    ],
    traffic: [
      'Город, где все по правилам',
      'Проезд закрыт всюду',
      'Схема объезда мысли',
      'Маршрут бумаги: 40 инстанций',
      'Пробка из клеток',
    ],
    alarm: ['Срочно, срочно, срочно', 'Папки «красные»', 'Квартальный отчёт в гневе', 'Всё под грифом', 'Комната для выговоров'],
  }[v];
  return doc(r, titles, ['неопластицизм, эмаль', 'холст, масло, изолента', 'прямые углы, масло'], tags);
}

export function flow(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { night: ['moon'], noon: ['sun'], fire: ['red'], fur: [] }),
    f = noise(r),
    pal: Record<typeof v, Pal> = {
      night: ['#12234a', '#1d4076', '#2f6aa0', '#79a9b8', '#d9d3a0', '#182b52'],
      noon: ['#e2a42a', '#eec455', '#d98a24', '#f3dc8e', '#8fae9a', '#c96f2a'],
      fire: ['#8a1512', '#b3261a', '#d1402a', '#e2703a', '#6b0f14', '#c23222'],
      fur: r.pick([
        ['#3a2a22', '#7a5236', '#b98452', '#e2c08c', '#553526'],
        ['#26343a', '#4f6d70', '#8fa8a0', '#d6d9c4', '#33474f'],
      ]),
    },
    P = pal[v],
    sky = v === 'night' || v === 'noon';
  fill(c, w, h, P[0]!);
  // вихри закручивают поле
  const eyes: [number, number, number, number][] = sky
    ? [
        [w * r.float(0.68, 0.8), h * r.float(0.15, 0.22), 1, 150],
        [w * r.float(0.3, 0.42), h * r.float(0.34, 0.42), -1, 170],
        [w * 0.1, h * 0.1, 1, 90],
      ]
    : Array.from({ length: v === 'fire' ? 3 : 4 }, () => [r.float(0, w), r.float(0, h), r.chance(0.5) ? 1 : -1, r.float(110, 220)]);
  const ang = (x: number, y: number) => {
    let vx = Math.cos(f(x / 260, y / 260) * 4 - 2),
      vy = Math.sin(f(x / 260, y / 260) * 4 - 2) * (sky ? 0.4 : 1);
    for (const [ex, ey, s, R] of eyes) {
      const dx = x - ex,
        dy = y - ey,
        d = Math.hypot(dx, dy) + 1,
        k = Math.exp(-((d / R) ** 2)) * 5;
      vx += (-dy / d) * k * s;
      vy += (dx / d) * k * s;
    }
    return Math.atan2(vy, vx);
  };
  c.lineCap = 'round';
  const [m] = eyes,
    heat = (x: number, y: number) => Math.max(0, 1 - Math.hypot(x - m![0], y - m![1]) / 230),
    n = 1050;
  for (let i = 0; i < n; i++) {
    let x = r.float(-20, w + 20),
      y = r.float(-20, h + 20);
    const base =
        sky && r.chance(heat(x, y) * 1.1) ? r.pick(v === 'night' ? ['#e8d27a', '#f0e2a2', '#a9c4a8'] : ['#fff0b0', '#f7d667']) : r.pick(P),
      lw = r.float(4, 12) * (1 - (i / n) * 0.45),
      pts: Pt[] = [[x, y]];
    for (let k = 0; k < 6; k++) {
      const a = ang(x, y);
      pts.push([(x += Math.cos(a) * 14), (y += Math.sin(a) * 14)]);
    }
    line(c, pts, jit(r, base, 0.16, 0.94), lw, true);
    if (i & 1)
      line(
        c,
        pts.map(([X, Y]): Pt => [X - lw * 0.2, Y - lw * 0.25]),
        lit(base, 0.35, 0.45),
        lw * 0.16,
        true,
      );
  }
  const tags = new Set<Tag>();
  if (sky) {
    const [x, y] = m!,
      night = v === 'night';
    tags.add(night ? 'moon' : 'sun');
    for (let i = 0; i < 5; i++) {
      ell(c, x, y, 74 - i * 5, 74 - i * 5);
      paint(c, null, night ? '#f1e6ad' : '#fff3bd', 4);
    }
    dot(c, x, y, 52, night ? '#f4e9b4' : '#f6c93c');
    if (night) dot(c, x + 24, y - 9, 45, '#2c5f94');
    else
      for (let i = 0; i < 26; i++)
        dab(c, r, x + r.float(-30, 30), y + r.float(-30, 30), r.float(0, 3), 26, 9, r.pick(['#fbe08a', '#f4b62c', '#ffefb8']));
    // город спит, управление — нет
    const g = h * 0.79;
    for (let i = 0; i < 260; i++) {
      const X = r.float(0, w),
        q = r.next();
      dab(
        c,
        r,
        X,
        g + q * q * (h - g) + 12,
        r.float(-0.25, 0.1),
        50,
        11,
        night ? r.pick(['#0f1c33', '#1b3040', '#24443f']) : r.pick(['#a8842c', '#c9a43c', '#7f8a3c', '#b8622a']),
      );
    }
    for (let i = 0; i < 9; i++) {
      const X = (i + 0.5) * (w / 9) + r.float(-12, 12),
        big = i === 5,
        H = big ? 150 : r.float(40, 74),
        W = big ? 84 : r.float(48, 70),
        b = g + 30 + r.float(-6, 10);
      poly(c, [
        [X - W / 2, b],
        [X - W / 2, b - H],
        [X, b - H - (big ? 26 : 30)],
        [X + W / 2, b - H],
        [X + W / 2, b],
      ]);
      paint(c, night ? jit(r, '#22304e', 0.12) : jit(r, '#d9c39a', 0.14), night ? '#0c1326' : '#5b3a20', 3);
      for (let a = 0; a < (big ? 5 : 1); a++)
        for (const s of big ? [-1, 0, 1] : [0]) {
          c.fillStyle = big ? '#f7cf4e' : night ? '#0e1830' : '#5b3a20';
          c.fillRect(X + s * 24 - 6, b - 32 - a * 25, 12, 15);
        }
    }
  }
  if (v === 'fire') tags.add('red');
  oil(c, w, h, r, { brush: 0.2, dark: 0.25 });
  const titles = {
    night: [
      'Ночь перед ревизией',
      'Небо не согласовано',
      'Управление не спит',
      'Луна с превышением полномочий',
      'Вихри в верхних инстанциях',
      'Свет горит на пятом этаже',
    ],
    noon: [
      'Полдень с головокружением',
      'Солнце превысило норму',
      'Отпуск, как его помнят',
      'Жара в районном масштабе',
      'Светило действует',
    ],
    fire: ['Приступ руководства', 'Гнев, слой за слоем', 'Борщ души', 'Красная строка без текста', 'Горит план'],
    fur: [
      'Ветер перемен (северный)',
      'Мысли до протокола',
      'Шерсть времени',
      'Куда всё катится',
      'Кот, вид очень близко (не доказано)',
      'Причёска эпохи',
    ],
  }[v];
  return doc(r, titles, ['поток сознания, масло', 'масло, мастихин, сквозняк', 'экспрессия, холст'], tags);
}

export function drip(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { web: [], spill: ['red'], cat: ['cat'], shot: ['red', 'circles'] }),
    red = v === 'spill' || v === 'shot',
    P = red
      ? ['#b3261a', '#8e1712', '#d4402c', '#1d1819', '#e8dcc0']
      : r.pick([
          ['#1d1a1b', '#e9e0cc', '#c98a2b', '#3f6470', '#8a8f86'],
          ['#20232c', '#e8dfca', '#c1432a', '#d9b04a', '#5f7f86'],
          ['#2a211e', '#efe6d2', '#7a9a8c', '#d17a5c', '#39506b'],
        ]),
    bg = v === 'shot' ? '#b32a1e' : r.pick(['#d9cbab', '#cdbf9f', '#e2d7bd']);
  fill(c, w, h, bg);
  tex(c, w, h, 'cloud', 0.8, 'overlay', 1.2);
  c.lineCap = c.lineJoin = 'round';
  /** Струя эмали: толстеет, где рука замешкалась, и роняет капли. */
  const pour = (col: string, lw: number, loops: number) => {
    let x = r.float(0, w),
      y = r.float(0, h),
      a = r.float(0, TAU),
      da = 0;
    let pts: Pt[] = [[x, y]];
    for (let i = 0; i < loops; i++) {
      da = da * 0.8 + r.float(-0.28, 0.28);
      const v0 = r.float(16, 44);
      if (x < -40 || x > w + 40 || y < -40 || y > h + 40) a = Math.atan2(h / 2 - y, w / 2 - x) + r.float(-0.6, 0.6);
      a += da;
      x += Math.cos(a) * v0;
      y += Math.sin(a) * v0;
      pts.push([x, y]);
      if (pts.length > 7) {
        line(c, pts, col, lw * r.float(0.5, 1.5), true);
        pts = pts.slice(-2);
      }
      if (r.chance(0.13)) dot(c, x + r.float(-24, 24), y + r.float(-24, 24), r.float(1.5, lw * 1.5), col);
      if (r.chance(0.06)) dot(c, x, y, lw * r.float(1.2, 2.2), col, lw * r.float(1, 1.8), a);
    }
  };
  const splat = (x: number, y: number, R: number, col: string) => {
    smooth(c, blob(r, x, y, R, R, 0.2, 16));
    paint(c, col);
    for (let i = 0; i < 22; i++) {
      const a = r.float(0, TAU),
        d = R * r.float(1.05, 2.4),
        q = R * r.float(0.03, 0.13);
      dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, q * 2, col, q, a);
      if (i % 3 === 0)
        line(
          c,
          [
            [x + Math.cos(a) * R * 0.8, y + Math.sin(a) * R * 0.8],
            [x + Math.cos(a) * d, y + Math.sin(a) * d],
          ],
          col,
          q,
        );
    }
    dot(c, x - R * 0.35, y - R * 0.38, R * 0.16, 'rgba(255,250,235,.35)', R * 0.08, -0.6);
  };
  const tags = new Set<Tag>();
  if (red) tags.add('red');
  if (v === 'web' || v === 'cat') {
    for (let k = 0; k < (v === 'cat' ? 3 : 8); k++) for (const col of r.shuffle(P)) pour(col, r.float(2, 8), v === 'cat' ? 34 : 52);
    for (let i = 0; i < 6; i++) splat(r.float(60, w - 60), r.float(60, h - 60), r.float(12, 34), r.pick(P));
  }
  if (v === 'spill') {
    // опрокинули ведро: верх залит, дальше само
    const f = noise(r),
      edge = (x: number) => h * (0.4 + 0.22 * f(x / 130) + 0.05 * f(x / 28, 4));
    for (let i = 0; i < 26; i++) {
      const x = r.float(10, w - 10),
        L = r.float(60, 430),
        q = r.float(5, 15),
        y = edge(x);
      limb(c, x, y - 30, y + L, q, jit(r, P[0]!, 0.05));
    }
    c.beginPath();
    c.moveTo(0, 0);
    for (let x = 0; x <= w; x += 12) c.lineTo(x, edge(x));
    c.lineTo(w, 0);
    paint(c, lin(c, 0, 0, 0, h * 0.6, '#a3201a', '#b92c1e', '#8e1712'));
    for (let i = 0; i < 9; i++)
      line(
        c,
        [
          [r.float(0, w), r.float(0, h * 0.3)],
          [r.float(0, w), r.float(0, h * 0.35)],
          [r.float(0, w), r.float(0, h * 0.35)],
        ],
        lit(P[2]!, 0.15, 0.35),
        r.float(3, 12),
        true,
      );
    for (let i = 0; i < 5; i++) pour(r.pick([P[3]!, P[4]!]), 4, 26);
    splat(w * r.float(0.25, 0.75), h * 0.84, 30, P[3]!);
  }
  if (v === 'shot') {
    tags.add('circles');
    const [x, y] = [w * 0.5, h * 0.44];
    for (let i = 0; i < 7; i++) {
      smooth(c, blob(r, x, y, 316 - i * 45, 316 - i * 45, 0.02, 14));
      paint(c, i % 2 ? jit(r, '#b3261a', 0.06) : jit(r, '#ecdfc2', 0.06));
    }
    for (let i = 0; i < 8; i++) splat(r.float(60, w - 60), r.float(60, h - 40), r.float(14, 32), r.pick(['#1d1819', '#1d1819', '#d9a23a']));
    for (let i = 0; i < 6; i++) pour('#1d1819', 3, 18);
  }
  if (v === 'cat') {
    // кто-то прошёл по мокрому и остался доволен
    tags.add('cat');
    const y0 = h * 0.9,
      steps = 13,
      K = '#191516';
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      at(c, 40 + t * (w * 0.6), y0 - Math.sin(t * 2.4) * 290 + (i % 2) * 34, 1.15, 0.9 - t * 1.4 + 1.2, () => {
        dot(c, 0, 0, 11, K, 9);
        for (let j = -1.5; j <= 1.5; j++) dot(c, j * 7.4, -14 + Math.abs(j) * 3, 4.2, K, 5);
      });
    }
    at(c, w * 0.76, h * 0.68, 2.6, -0.04, () => catWalk(c, K, '#e7b934'));
  }
  oil(c, w, h, r, { brush: 0.14, dark: 0.2 });
  tex(c, w, h, 'grain', 0.4);
  const titles = {
    web: [
      'Уронил и подписал',
      'Ремонт в душе',
      'Взрыв на складе чувств',
      'Без названия и без стыда',
      'Провода отдела связи',
      'Черновик всего',
    ],
    spill: ['Краска кончилась на мне', 'Опрокинуто при исполнении', 'Красное пошло вниз', 'Потолок соседа', 'Ведро имело мнение'],
    cat: ['Соавтор ушёл не простившись', 'Кот внёс правки', 'Исправленному не верить', 'Проходил мимо искусства', 'Подпись в четыре лапы'],
    shot: ['Цель поражена чернилами', 'Мимо, но от души', 'Попадание в план', 'Мишень оправдывается', 'Яблочко зачеркнуть'],
  }[v];
  return doc(r, titles, ['живопись действия, что было', 'эмаль, пол, свидетели', 'половая краска, холст'], tags);

  function limb(c: Ctx, x: number, y0: number, y1: number, q: number, col: string): void {
    c.fillStyle = col;
    c.fillRect(x - q / 2, y0, q, y1 - y0);
    dot(c, x, y1, q * 0.72, col, q);
    line(
      c,
      [
        [x - q * 0.2, y0],
        [x - q * 0.2, y1],
      ],
      'rgba(255,235,215,.25)',
      q * 0.15,
    );
  }
}

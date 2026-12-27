// Плакат и ар-деко.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { COATS, catSit, horse } from './animals.ts';
import { bossBody, bossHead, look } from './boss.ts';
import { bottlePath, maria, person, tractor } from './figures.ts';
import { TAU, al, at, doc, dot, ell, fill, limb, lin, line, lit, paint, poly, rad, smooth, tex, text, variant, vignette } from './kit.ts';
import { folds, screen } from './paper.ts';

// ─────────── плакат ───────────
export function poster(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { stare: ['boss', 'face', 'red'], march: ['stairs', 'queue', 'sun'], tractor: ['tractor', 'sun', 'red'] }),
    R = '#c02a1c',
    K = '#1b1716',
    P = '#ecdfbf',
    O = '#dc9230',
    tags: Tag[] = [];
  let titles: string[], slogan: [string, string];
  const rays = (x: number, y: number, n: number, a: string, b: string, off = 0) => {
    fill(c, w, h, a);
    for (let i = 0; i < n; i++) {
      const [p, q] = [((i * 2) / (n * 2)) * TAU + off, ((i * 2 + 1) / (n * 2)) * TAU + off];
      poly(c, [
        [x, y],
        [x + Math.cos(p) * 1300, y + Math.sin(p) * 1300],
        [x + Math.cos(q) * 1300, y + Math.sin(q) * 1300],
      ]);
      paint(c, b);
    }
  };
  if (v === 'stare') {
    tags.push('boss', 'face', 'red');
    rays(w * 0.5, h * 0.4, 14, R, '#a82016');
    const k = look(
      r,
      { skin: '#e0a878', light: '#f4dcb0', shade: '#8a2a1c', blush: '#c02a1c', hair: K, line: K, white: P },
      { brow: 1, hair: K, wart: false },
    );
    c.save();
    c.beginPath();
    c.rect(0, 0, w, h * 0.77);
    c.clip();
    at(c, w * 0.5, h * 0.35, 1.5, 0, () => {
      bossBody(c, r, { cloth: '#2a2624', trim: R, ink: K, epaulettes: false, shirt: P }, k);
      bossHead(c, r, k);
    });
    // перст
    at(c, w * 0.5, h * 0.7, 1, 0, () => {
      limb(
        c,
        [
          [190, 190],
          [150, 90],
          [70, 20],
        ],
        [190, 170, 130],
        K,
      );
      limb(
        c,
        [
          [86, 66],
          [70, 40],
          [50, 20],
        ],
        [140, 132, 128],
        P,
      );
      smooth(c, [
        [-60, -30],
        [0, -66],
        [70, -50],
        [110, 0],
        [90, 66],
        [20, 90],
        [-50, 66],
        [-80, 20],
      ]);
      paint(c, '#e6b384', K, 5);
      for (let i = 0; i < 3; i++)
        line(
          c,
          [
            [34 + i * 5, -34 + i * 34],
            [84, -28 + i * 34],
            [92, -10 + i * 34],
          ],
          K,
          4.5,
          true,
        );
      ell(c, -26, 8, 46, 48);
      paint(c, rad(c, -34, -4, 4, 58, '#f8e2b8', '#e6b384', '#a84a30'), K, 6);
      ell(c, -30, 14, 24, 27);
      paint(c, '#f4dcb4', K, 3.4);
      line(
        c,
        [
          [-60, -22],
          [-26, -34],
          [8, -22],
        ],
        al(K, 0.5),
        3,
        true,
      );
    });
    c.restore();
    slogan = r.pick([
      ['А ТЫ', 'ПОДОЖДАЛ?'],
      ['ТЫ УЖЕ', 'НЕ ПОНЯЛ?'],
      ['ЧТО ТЫ СДЕЛАЛ', 'ДЛЯ ПАУЗЫ?'],
      ['ЭТО ТЫ', 'ПОДУМАЛ?'],
    ]);
    titles = [
      'Палец смотрит на вас',
      'Ты уже не понял?',
      'Вопрос ребром ладони',
      'Плакат, от которого отводят глаза',
      'Наглядная агитация за тишину',
      'Указующий, без указания',
    ];
  } else if (v === 'tractor') {
    tags.push('tractor', 'sun', 'red');
    rays(w * 0.7, h * 0.24, 16, R, '#d8472c');
    dot(c, w * 0.7, h * 0.24, 122, O);
    dot(c, w * 0.7, h * 0.24, 104, '#f2c65a');
    poly(c, [
      [0, h * 0.62],
      [w, h * 0.46],
      [w, h],
      [0, h],
    ]);
    paint(c, K);
    for (let i = 0; i < 9; i++)
      line(
        c,
        [
          [-20, h * (0.66 + i * 0.03)],
          [w + 20, h * (0.5 + i * 0.045)],
        ],
        i % 2 ? '#5a3a24' : '#3a2820',
        9,
      );
    at(c, w * 0.42, h * 0.61, 3.3, -0.17, () => tractor(c, { body: P, dark: K, hub: O, glass: '#8fa8a0', man: '#e0a878' }));
    for (let i = 0; i < 6; i++) dot(c, w * 0.6 + i * 34, h * 0.2 - i * 26 + 16, 20 + i * 7, al(K, 0.85), 16 + i * 5);
    slogan = r.pick([
      ['ВПЕРЁД,', 'НО НЕ СЕЙЧАС'],
      ['ЕДЕМ,', 'ГДЕ СТОИМ'],
      ['ДАДИМ', 'ЧТО ОСТАЛОСЬ'],
      ['ВСПАШЕМ', 'ДО РЕШЕНИЯ'],
    ]);
    titles = [
      'Вперёд, но не сейчас',
      'Трактор обещает',
      'План по надежде',
      'Пахота на бумаге',
      'Стоячее движение',
      'Наклон в сторону успеха',
    ];
  } else {
    tags.push('stairs', 'queue', 'sun');
    rays(w * 0.8, h * 0.2, 15, P, '#e2cfa0', 0.1);
    dot(c, w * 0.8, h * 0.2, 112, R);
    // лестница обрывается, флаги чистые
    const n = 8,
      sx = w / 9.2,
      top = h * 0.4;
    c.beginPath();
    c.moveTo(-10, h);
    for (let i = 0; i < n; i++) {
      c.lineTo(i * sx - 10, h * 0.76 - i * 44);
      c.lineTo((i + 1) * sx - 10, h * 0.76 - i * 44);
    }
    c.lineTo(n * sx - 10, h);
    paint(c, lin(c, 0, top, 0, h, R, '#8e1a12'));
    for (let i = 0; i < n; i++) {
      c.fillStyle = K;
      c.fillRect(i * sx - 10, h * 0.76 - i * 44, sx, 9);
    }
    for (let i = 0; i < n; i++)
      at(c, (i + 0.5) * sx - 10, h * 0.76 - i * 44, 1.62, i === n - 1 ? 0.2 : 0, () => {
        person(c, { coat: i % 2 ? '#2f2a28' : '#8e1a12', dark: K, skin: '#e6b384', hat: i % 4, thin: 0.9 });
        if (i % 2 === 0) {
          line(
            c,
            [
              [17, -34],
              [26, -150],
            ],
            K,
            3,
          );
          smooth(c, [
            [26, -150],
            [50, -158],
            [74, -148],
            [92, -154],
            [90, -112],
            [70, -106],
            [48, -116],
            [23, -110],
          ]);
          paint(c, '#faf4e2', K, 1.6);
        }
      });
    slogan = r.pick([
      ['ДАДИМ', 'НИЧЕГО В СРОК'],
      ['ВСЕ КАК ОДИН,', 'ОДИН КАК НИКТО'],
      ['БОЛЬШЕ', 'МЕНЬШЕГО'],
      ['ВЫШЕ НЕЛЬЗЯ,', 'НО НАДО'],
    ]);
    titles = [
      'Агитация за ничто',
      'Чистые флаги, чистые руки',
      'Ступени кончились раньше людей',
      'Шествие в указанном направлении',
      'Лозунг подберут позже',
      'Все как один, фамилия неизвестна',
    ];
  }
  // подвал со словами
  poly(c, [
    [0, h * 0.79],
    [w, h * 0.735],
    [w, h],
    [0, h],
  ]);
  paint(c, v === 'march' ? K : P);
  poly(c, [
    [0, h * 0.79],
    [w, h * 0.735],
    [w, h * 0.75],
    [0, h * 0.805],
  ]);
  paint(c, v === 'march' ? R : K);
  at(c, w / 2, h * 0.865, 1, -0.05, () => {
    const col = v === 'march' ? P : R;
    text(c, slogan[0], -w * 0.44, -8, 'osw', 60, v === 'march' ? O : K, w * 0.86, 'left');
    text(c, slogan[1], 0, 96, 'osw', 100, col, w * 0.88);
  });
  text(
    c,
    r.pick(['Тираж 1 экз. Расклеивать изнутри', 'Срывать запрещено, читать не советуем', 'Заказ № 0. Бесплатно и бесполезно']),
    16,
    24,
    'mono',
    14,
    v === 'march' ? '#7a6a50' : '#f0c8a0',
    w - 50,
    'left',
  );
  screen(c, w, h, 4, 1.05, K, 0.13);
  tex(c, w, h, 'fibre', 0.45);
  tex(c, w, h, 'grain', 0.8);
  folds(c, w, h, r);
  vignette(c, w, h, 0.22);
  return doc(r, titles, ['плакат, литография', 'агитация, 3 краски', 'плакат, бумага, клейстер'], tags);
}

// ─────────── ар-деко ───────────
export function deco(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { bottle: ['bottle', 'sun'], cat: ['cat', 'moon'], tower: ['stairs', 'moon'], race: ['horse', 'sun'] }),
    [N, E, A] = r.pick([
      ['#10191f', '#17454a', '#2f7a74'],
      ['#15121c', '#3a1f3f', '#7a3a5a'],
      ['#101a16', '#1c4030', '#3f7a58'],
    ] as const),
    G = '#d9b25a',
    P = '#f0e2bc',
    tags: Tag[] = [];
  const gold = lin(c, 0, 0, w, h, '#f4dc98', '#c0923a', '#eccb78', '#a8782a');
  fill(c, w, h, N);
  // веер лучей
  const [ox, oy] = [w / 2, h * 0.52];
  for (let i = 0; i < 24; i++) {
    const a = Math.PI + (i / 24) * Math.PI,
      b = a + Math.PI / 48;
    poly(c, [
      [ox, oy],
      [ox + Math.cos(a) * 800, oy + Math.sin(a) * 800],
      [ox + Math.cos(b) * 800, oy + Math.sin(b) * 800],
    ]);
    paint(c, rad(c, ox, oy, 40, 620, A, E, N));
  }
  let head: string, sub: string, titles: string[];
  const disc = (y: number, R: number, col: string) => {
    for (let i = 0; i < 4; i++) {
      ell(c, ox, y, R + 16 + i * 15);
      paint(c, null, al(G, 0.9 - i * 0.2), 5 - i);
    }
    dot(c, ox, y, R, col);
  };
  if (v === 'bottle') {
    tags.push('bottle', 'sun');
    disc(h * 0.34, 168, '#e6a83c');
    for (let i = 0; i < 9; i++)
      line(
        c,
        [
          [ox - 160 + i * 4, h * 0.36 + i * 14],
          [ox + 160 - i * 4, h * 0.36 + i * 14],
        ],
        al('#c0602a', 0.7),
        3 + i,
      );
    at(c, ox, h * 0.63, 4.7, 0, () => {
      bottlePath(c);
      paint(c, lin(c, -15, 0, 15, 0, lit(A, 0.3), A, N), P, 0.9);
      c.save();
      c.clip();
      poly(c, [
        [-2, -100],
        [15, -100],
        [15, 0],
        [3, 0],
      ]);
      paint(c, 'rgba(0,0,0,.35)');
      line(
        c,
        [
          [-10, -56],
          [-10, -6],
        ],
        'rgba(255,255,240,.8)',
        1.5,
      );
      c.restore();
      poly(c, [
        [-14, -20],
        [0, -48],
        [14, -20],
        [0, -14],
      ]);
      paint(c, G, N, 0.8);
      text(c, 'ТС-С', 0, -23, 'osw', 7.5, N);
      poly(c, [
        [-5, -97],
        [5, -97],
        [7, -108],
        [0, -114],
        [-7, -108],
      ]);
      paint(c, G);
    });
    [head, sub] = r.pick([
      ['МОЛЧАНИЕ', 'ликёр. Три глотка — и вы согласны'],
      ['«НЕВЕДЕНИЕ»', 'эликсир спокойного сна при должности'],
      ['ТОНИК «ДА»', 'укрепляет кивок'],
    ]);
    titles = [
      'Реклама молчания',
      'Ликёр для согласных',
      'Три капли на совещание',
      'Пейте, пока разрешено',
      'Вкус одобрен дегустатором, оба раза',
      'Тара говорит сама',
    ];
  } else if (v === 'cat') {
    tags.push('cat', 'moon');
    disc(h * 0.33, 178, '#f0e4bc');
    maria(c, ox, h * 0.33, 178, 'rgba(170,150,90,.35)');
    at(c, ox, h * 0.63, 3.9, 0, () => catSit(c, { ...COATS[2]!, col: '#1c181e', dark: '#0c0a0e', light: '#4a424c' }, 0.8));
    at(c, ox, h * 0.63, 3.9, 0, () => {
      poly(c, [
        [-15, -52],
        [0, -46],
        [-15, -40],
      ]);
      paint(c, '#c0341f', G, 0.6);
      poly(c, [
        [15, -52],
        [0, -46],
        [15, -40],
      ]);
      paint(c, '#c0341f', G, 0.6);
      dot(c, 0, -46, 3, G);
      // цилиндр, потому что вечер
      c.fillStyle = '#0c0a0e';
      c.fillRect(-13, -120, 26, 24);
      ell(c, 0, -96, 21, 3.6);
      paint(c, '#0c0a0e', G, 0.7);
      c.fillStyle = G;
      c.fillRect(-13, -102, 26, 3.4);
    });
    [head, sub] = r.pick([
      ['ТИХИЙ ЧАС', 'ночной клуб для служащих. Вход молча'],
      ['«У ВАСИ»', 'варьете. Мышей просим не беспокоиться'],
      ['КАБАРЕ «НЕТ»', 'ежедневно ничего не происходит'],
    ]);
    titles = [
      'Афиша закрытого заведения',
      'Кот принимает после полуночи',
      'Вечер без объявленной темы',
      'Ночная жизнь с разрешения',
      'Мест нет, но есть кот',
      'Швейцар четвёртого класса',
    ];
  } else if (v === 'tower') {
    tags.push('stairs', 'moon');
    dot(c, w * 0.8, h * 0.15, 52, '#f0e4bc');
    maria(c, w * 0.8, h * 0.15, 52, 'rgba(170,150,90,.35)');
    // небоскрёб без лифта
    for (const [W, y0] of [
      [330, 0.4],
      [250, 0.27],
      [170, 0.17],
      [90, 0.1],
      [22, 0.035],
    ] as const) {
      c.fillStyle = lin(c, ox - W / 2, 0, ox + W / 2, 0, lit(A, 0.2), E, N);
      c.fillRect(ox - W / 2, h * y0, W, h * 0.66 - h * y0);
      c.strokeStyle = G;
      c.lineWidth = 2.4;
      c.strokeRect(ox - W / 2, h * y0, W, h * 0.66 - h * y0);
      for (let x = -W / 2 + 14; x < W / 2 - 8; x += 22)
        for (let y = h * y0 + 18; y < h * 0.44; y += 24)
          if (W > 60 && r.chance(0.7)) {
            c.fillStyle = r.chance(0.75) ? '#f2cf6a' : al(N, 0.6);
            c.fillRect(ox + x, y, 9, 14);
          }
    }
    for (let i = 0; i < 9; i++) {
      const y = h * 0.44 + i * 22,
        W = 110 + i * 50;
      c.fillStyle = i % 2 ? '#c9a04a' : '#ecd394';
      c.fillRect(ox - W / 2, y, W, 22);
      c.fillStyle = al(N, 0.45);
      c.fillRect(ox - W / 2, y + 17, W, 5);
    }
    for (const [x, i, k] of [
      [-20, 1, 1],
      [60, 4, 2],
      [-120, 6, 3],
      [130, 8, 0],
    ] as const)
      at(c, ox + x, h * 0.44 + i * 22 + 14, 0.6 + i * 0.045, 0, () =>
        person(c, { coat: '#1c181e', dark: '#0c0a0e', skin: '#e6b384', hat: k, bag: 1, back: true }),
      );
    [head, sub] = r.pick([
      ['«ИНСТАНЦИЯ»', 'гранд-отель. 40 этажей, лифт обещан'],
      ['ДОМ ОТКАЗА', 'все приёмные под одной крышей'],
      ['ПАЛАС «ПОДОЖДИТЕ»', 'номера с видом на очередь'],
    ]);
    titles = [
      'Отель, где вас ждали вчера',
      'Сорок этажей без лифта',
      'Приём на крыше',
      'Парадный подъезд, входа нет',
      'Архитектура вежливого отказа',
      'Подъём за свой счёт',
    ];
  } else {
    tags.push('horse', 'sun');
    disc(h * 0.3, 150, '#e6a83c');
    for (let i = 0; i < 3; i++)
      at(c, ox - 70 + i * 66, h * (0.53 + i * 0.045), 2.35, -0.05, () =>
        horse(c, 'gallop', [lit(A, 0.25), '#c0923a', P][i]!, [N, '#7a5420', G][i]!, ['#5fa89a', '#f4dc98', '#ffffff'][i]!),
      );
    for (let i = 0; i < 10; i++)
      line(
        c,
        [
          [0, h * (0.5 + i * 0.015)],
          [r.float(60, 210), h * (0.5 + i * 0.015)],
        ],
        al(G, 0.7),
        2.6,
      );
    [head, sub] = r.pick([
      ['БЕГА', 'победитель известен, но пока секрет'],
      ['«ФАВОРИТ»', 'ипподром. Ставки сделаны за вас'],
      ['ДЕРБИ', 'в пределах отведённой полосы'],
    ]);
    titles = [
      'Все пришли вторыми',
      'Победитель утверждён заранее',
      'Фаворит бежит осторожно',
      'Скачки в рамках сметы',
      'Кони не читали программу',
    ];
  }
  // подвал
  c.fillStyle = N;
  c.fillRect(0, h * 0.67, w, h);
  c.fillStyle = gold;
  c.fillRect(0, h * 0.665, w, 7);
  c.fillRect(0, h * 0.68, w, 2.4);
  text(c, head, w / 2, h * 0.815, 'osw', 108, gold, w - 150);
  text(c, sub, w / 2, h * 0.872, 'bold', 30, P, w - 150);
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) {
      c.fillStyle = gold;
      c.fillRect(ox + s * (70 + i * 34) - 13, h * 0.905 + i * 4, 26, 4);
    }
  poly(c, [
    [ox, h * 0.888],
    [ox + 20, h * 0.91],
    [ox, h * 0.932],
    [ox - 20, h * 0.91],
  ]);
  paint(c, gold);
  // рама со ступенчатыми углами
  for (const [q, l] of [
    [22, 6],
    [34, 2],
  ] as const) {
    const s = 34;
    poly(c, [
      [q + s, q],
      [w - q - s, q],
      [w - q - s, q + s / 2],
      [w - q - s / 2, q + s / 2],
      [w - q - s / 2, q + s],
      [w - q, q + s],
      [w - q, h - q - s],
      [w - q - s / 2, h - q - s],
      [w - q - s / 2, h - q - s / 2],
      [w - q - s, h - q - s / 2],
      [w - q - s, h - q],
      [q + s, h - q],
      [q + s, h - q - s / 2],
      [q + s / 2, h - q - s / 2],
      [q + s / 2, h - q - s],
      [q, h - q - s],
      [q, q + s],
      [q + s / 2, q + s],
      [q + s / 2, q + s / 2],
      [q + s, q + s / 2],
    ]);
    paint(c, null, gold, l);
  }
  tex(c, w, h, 'grain', 0.6);
  tex(c, w, h, 'fibre', 0.18);
  vignette(c, w, h, 0.2, '0,0,0');
  return doc(r, titles, ['реклама, литография, бронза', 'ар-деко, афиша', 'афиша, 4 краски и золото'], tags);
}

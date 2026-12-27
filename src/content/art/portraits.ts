// Парадные портреты: начальник и кот.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { COATS, catFace, fish, pigeon } from './animals.ts';
import { TONES, bossBody, bossHead, look } from './boss.ts';
import { maria, medal, orb } from './figures.ts';
import { TAU, at, blob, dabs, doc, dot, ell, fill, limb, lin, line, lit, oil, paint, poly, rad, roll, smooth, variant } from './kit.ts';

// ─────────── парадный портрет ───────────
/** Бархатная драпировка с кистью. */
function drape(c: Ctx, r: Rng, x0: number, x1: number, h: number, col: string, swing: number): void {
  const n = 7;
  for (let i = 0; i < n; i++) {
    const a = x0 + ((x1 - x0) * i) / n,
      b = x0 + ((x1 - x0) * (i + 1.25)) / n,
      s = swing * (1 - i / n);
    c.beginPath();
    c.moveTo(a, -10);
    c.bezierCurveTo(a, h * 0.3, a + s, h * 0.5, a + s * 0.3, h + 10);
    c.lineTo(b + s * 0.3, h + 10);
    c.bezierCurveTo(b + s, h * 0.5, b, h * 0.3, b, -10);
    paint(c, lin(c, a, 0, b + s * 0.4, 0, lit(col, -0.62), [0.45, lit(col, r.float(0, 0.16))], [0.7, col], [1, lit(col, -0.6)]));
  }
}
const chest = (c: Ctx, r: Rng, n: number, x: number, y: number, cols: number, s = 1) => {
  for (let i = 0; i < n; i++)
    medal(c, r, x + (i % cols) * 27 * s + (Math.floor(i / cols) % 2) * 8, y + Math.floor(i / cols) * 34 * s, s * r.float(0.92, 1.08));
};
export function bossPortrait(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      parade: ['boss', 'face', 'pigeon', 'red'],
      cabinet: ['boss', 'face', 'pigeon'],
      storm: ['boss', 'face', 'pigeon', 'moon'],
    }),
    bird = roll(r, want, 'pigeon', 0.5),
    tags: (Tag | false)[] = ['boss', 'face', bird && 'pigeon', v === 'parade' && 'red', v === 'storm' && 'moon'],
    k = look(r, TONES.oil),
    X = w * 0.5,
    Y = h * 0.4;
  if (v === 'parade') {
    fill(c, w, h, lin(c, 0, 0, w, h, '#4a3a2c', '#241a16'));
    // колонна
    c.fillStyle = lin(c, w * 0.7, 0, w * 0.92, 0, '#6d6250', '#cdbf9f', '#8a7d66', '#453b30');
    c.fillRect(w * 0.7, 0, w * 0.22, h);
    for (let i = 0; i < 6; i++)
      line(
        c,
        [
          [w * (0.725 + i * 0.034), 0],
          [w * (0.725 + i * 0.034), h],
        ],
        'rgba(40,30,20,.35)',
        4,
      );
    drape(c, r, -30, w * 0.62, h, '#a3201c', 150);
    drape(c, r, w * 0.8, w * 1.1, h, '#8e1b18', -70);
    limb(
      c,
      [
        [w * 0.05, h * 0.05],
        [w * 0.4, h * 0.16],
        [w * 1.02, h * -0.02],
      ],
      [60, 78, 60],
      lin(c, 0, 0, 0, h * 0.18, '#7d1514', '#b8291f', '#6b1010'),
    );
    for (let i = 0; i < 46; i++) {
      const t = i / 45,
        x = w * ((1 - t) ** 2 * 0.05 + 2 * t * (1 - t) * 0.4 + t * t * 1.02),
        y = h * ((1 - t) ** 2 * 0.05 + 2 * t * (1 - t) * 0.16 - t * t * 0.02) + 32;
      limb(
        c,
        [
          [x, y],
          [x, y + 24],
        ],
        [7, 9],
        i % 2 ? '#d9ab42' : '#9c7022',
      );
    }
  } else if (v === 'cabinet') {
    fill(c, w, h, lin(c, 0, 0, w, 0, '#4a5a48', '#2c3a30'));
    // собрание собственных сочинений
    for (let s = 0; s < 6; s++) {
      const y = 40 + s * 150;
      let x = w * 0.62;
      const col = r.pick(['#7a2a1f', '#2f4a5e', '#6b5a2c', '#3f2f3f']);
      while (x < w) {
        const W = r.float(20, 26);
        c.fillStyle = lin(c, x, 0, x + W, 0, lit(col, 0.18), lit(col, -0.4));
        c.fillRect(x, y, W - 1, 120);
        c.fillStyle = '#d0a548';
        c.fillRect(x + 3, y + 16, W - 7, 3);
        c.fillRect(x + 3, y + 96, W - 7, 3);
        x += W;
      }
      c.fillStyle = lin(c, 0, y + 120, 0, y + 146, '#8a5a30', '#3a2212');
      c.fillRect(w * 0.6, y + 120, w * 0.4, 28);
    }
    // на стене — он же, поменьше
    const f = [w * 0.05, h * 0.06, 190, 240] as const;
    c.fillStyle = lin(c, f[0], f[1], f[0] + 190, f[1] + 240, '#e8c66a', '#8a5f1f');
    c.fillRect(...f);
    c.fillStyle = '#5a4636';
    c.fillRect(f[0] + 18, f[1] + 18, 154, 204);
    c.save();
    c.beginPath();
    c.rect(f[0] + 18, f[1] + 18, 154, 204);
    c.clip();
    at(c, f[0] + 95, f[1] + 112, 0.52, 0, () => {
      bossBody(c, r, { cloth: '#39454c', trim: '#a8281c', ink: '#120c0a', epaulettes: false }, k);
      bossHead(c, r, k);
    });
    c.restore();
  } else {
    fill(c, w, h, lin(c, 0, 0, 0, h, '#1c2733', '#4a5a62', '#8a7a5e'));
    dabs(
      c,
      r,
      [0, 0, w, h * 0.75],
      260,
      90,
      26,
      (x, y) => r.pick(y < h * 0.35 ? ['#26343f', '#3a4a54', '#55656a', '#1a242e'] : ['#6d7468', '#8a8468', '#46545a']),
      (x, y) => Math.sin(x / 160 + y / 210) * 0.6 - 0.3,
      0.7,
    );
    orb(c, w * 0.8, h * 0.13, 46, '#efe6c4', '#d9d6b0', 3.4);
    maria(c, w * 0.8, h * 0.13, 46);
    // за спиной — вверенное хозяйство
    c.fillStyle = '#1d1c1c';
    for (let i = 0; i < 7; i++) {
      const [x, W, H] = [i * 118 - 20, r.float(60, 100), r.float(40, 120)];
      c.fillRect(x, h * 0.72 - H, W, h);
      c.fillRect(x + W * 0.3, h * 0.72 - H - r.float(40, 120), 14, 200);
      dabs(
        c,
        r,
        [x + W * 0.2, h * 0.38, 70, 90],
        8,
        60,
        20,
        () => '#5a5a58',
        () => -0.7,
        0.4,
      );
    }
  }
  const mil = v !== 'cabinet' || r.chance(0.35),
    cloth = v === 'parade' ? r.pick(['#3b4a36', '#2f3f4e', '#e2d9c4']) : r.pick(['#39454c', '#3f3a36', '#33402f']);
  at(c, X, Y, 1.42, 0, () => {
    // тень на фоне
    dot(c, 40, 60, 260, rad(c, 40, 60, 60, 260, 'rgba(10,5,5,.5)', 'rgba(10,5,5,0)'));
    bossBody(
      c,
      r,
      { cloth, trim: '#a8281c', ink: '#120c0a', epaulettes: mil, sash: mil && r.chance(0.6) ? r.pick(['#a8281c', '#2f5d7d']) : undefined },
      k,
    );
    bossHead(c, r, k);
    const n = r.int(9, 17);
    chest(c, r, n, 56, 218, 5, 1.05);
    if (mil && n > 12) chest(c, r, 4, -150, 240, 2, 1.05);
    if (!mil)
      for (const s of [0, 1, 2])
        limb(
          c,
          [
            [-120 + s * 11, 236],
            [-120 + s * 11, 196 - s * 5],
          ],
          [7, 5],
          ['#7a2a1f', '#d9a43c', '#2f4a5e'][s]!,
        );
    if (bird)
      at(c, -158, mil ? 134 : 152, 1.9, 0, () => {
        pigeon(c);
        medal(c, r, 14, -24, 0.42);
      });
  });
  oil(c, w, h, r, { cracks: 0.55, brush: 0.42, dark: 0.45 });
  const titles = bird
    ? [
        'Портрет с заместителем',
        'Начальник и птица, оба при исполнении',
        'Голубь одобрил',
        'Двое в мундирах',
        'Сидит на плече, пишет в отчёт',
        'Доклад на ухо',
      ]
    : {
        parade: [
          'Парадный портрет в будний день',
          'Ордена держат китель',
          'За выслугу портрета',
          'Отлит в масле',
          'Наградил себя сам',
          'Китель, тяжёлый случай',
        ],
        cabinet: [
          'Портрет под портретом',
          'Руководитель на фоне себя',
          'Читал всё, что запретил',
          'Собрание одного сочинителя',
          'Занят до пенсии',
          'Кабинет с человеком',
        ],
        storm: ['Начальник и стихия, согласовано', 'Буря отложена', 'На фоне вверенных труб', 'Гроза района', 'Погоду не утверждал'],
      }[v];
  return doc(r, titles, ['холст, масло, орден', 'парадный портрет, лак', 'холст, масло, по пояс и выше'], tags);
}

// ─────────── кот в мундире ───────────
export function catPortrait(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { general: ['cat', 'red'], admiral: ['cat', 'moon'], noble: ['cat', 'fish'] }),
    coat = r.pick(COATS),
    X = w * 0.5,
    Y = h * 0.4;
  if (v === 'general') {
    fill(c, w, h, '#3a1512');
    drape(c, r, -20, w * 1.04, h, '#9c211b', 60);
  } else if (v === 'admiral') {
    fill(c, w, h, lin(c, 0, 0, 0, h * 0.6, '#131c33', '#33466a'));
    dabs(
      c,
      r,
      [0, 0, w, h * 0.5],
      130,
      100,
      24,
      () => r.pick(['#1a2542', '#2c3d63', '#47597d', '#16203a']),
      () => 0.1,
      0.6,
    );
    orb(c, w * 0.82, h * 0.13, 50, '#f0e6bf', '#d6d9c0', 4);
    maria(c, w * 0.82, h * 0.13, 50);
    dabs(
      c,
      r,
      [0, h * 0.5, w, h * 0.5],
      190,
      90,
      15,
      x => (Math.abs(x - w * 0.82) < 60 && r.chance(0.5) ? '#d9d6b0' : r.pick(['#1b2f4a', '#27456a', '#13233a', '#3c6080'])),
      () => 0,
      0.85,
    );
    // эскадра
    for (const x of [0.1, 0.24, 0.93])
      at(c, w * x, h * 0.505, r.float(0.6, 1), 0, () => {
        poly(c, [
          [-40, -10],
          [42, -14],
          [30, 4],
          [-32, 4],
        ]);
        paint(c, '#1a1410');
        for (const s of [-18, 10]) {
          poly(c, [
            [s, -12],
            [s, -74],
            [s + 24, -20],
          ]);
          paint(c, '#d6c8a4');
        }
      });
  } else {
    fill(c, w, h, rad(c, w * 0.4, h * 0.35, 40, h * 0.8, '#6b5438', '#2c2018', '#120c0a'));
  }
  dot(c, X + 40, Y + 60, 360, rad(c, X + 40, Y + 60, 90, 360, 'rgba(8,4,4,.5)', 'rgba(8,4,4,0)'));
  at(c, X, Y, 1.42, 0, () => {
    const skin = { skin: coat.col, shade: coat.dark };
    if (v === 'noble') {
      bossBody(c, r, { cloth: '#2a2430', trim: '#c9a046', ink: '#0c0808', epaulettes: false, shirt: '#2a2430' }, skin);
      // жабо: чем больше складок, тем меньше сомнений
      for (let q = 0; q < 2; q++)
        for (let i = 0; i < 26; i++) {
          const a = (i / 26) * TAU,
            R = 118 - q * 22;
          at(c, Math.cos(a) * R, 112 + Math.sin(a) * (34 - q * 6), 1, 0, () => {
            ell(c, 0, 0, 17, 14);
            paint(c, rad(c, -3, -4, 2, 18, '#fffaf0', '#cfc6b4', '#8a8274'), 'rgba(40,30,26,.5)', 1.4);
          });
        }
      ell(c, 0, 104, 92, 22);
      paint(c, '#e9e0cf');
      for (let i = 0; i < 9; i++)
        dot(
          c,
          -64 + i * 16,
          196 + Math.sin((i / 8) * Math.PI) * 52,
          9,
          rad(c, -66 + i * 16, 193 + Math.sin((i / 8) * Math.PI) * 52, 1, 10, '#fff0b8', '#c98f2c', '#5f3d12'),
        );
    } else {
      bossBody(
        c,
        r,
        {
          cloth: v === 'general' ? '#38483a' : '#22304c',
          trim: v === 'general' ? '#a8281c' : '#e6dcc4',
          ink: '#0c0808',
          epaulettes: true,
          sash: r.chance(0.5) ? '#c9a046' : undefined,
        },
        skin,
      );
      chest(c, r, r.int(6, 11), 56, 222, 4, 1.1);
    }
    at(c, 0, 16, 2.15, 0, () => catFace(c, coat, r.float(0.5, 1), '#1a1210'));
    if (v === 'admiral') {
      smooth(c, [
        [-128, -72],
        [-60, -96],
        [0, -166],
        [60, -96],
        [128, -72],
        [60, -62],
        [0, -70],
        [-60, -62],
      ]);
      paint(c, lin(c, 0, -160, 0, -60, '#34456a', '#131a2c'), '#0a0a12', 3);
      line(
        c,
        [
          [-122, -73],
          [-58, -90],
          [0, -156],
          [58, -90],
          [122, -73],
        ],
        '#d9ab42',
        6,
      );
      dot(c, 0, -106, 14, '#a8281c');
      dot(c, 0, -106, 7, '#efe6d0');
    }
    if (v === 'noble') {
      at(c, -4, 284, 1.05, -0.12, () => fish(c, { col: '#a3b3b8', dark: '#4a5a66', ink: '#10100f', sad: true }));
      for (const [x, y] of [
        [-30, 288],
        [40, 280],
      ] as const) {
        smooth(c, blob(r, x, y + 22, 34, 25, 0.04, 9));
        paint(c, rad(c, x - 8, y + 12, 3, 38, coat.light, coat.col, coat.dark), '#1a1210', 2);
        for (const d of [-12, 0, 12])
          line(
            c,
            [
              [x + d, y + 6],
              [x + d, y + 22],
            ],
            '#1a1210',
            2.4,
          );
      }
    }
  });
  oil(c, w, h, r, { cracks: 0.55, brush: 0.4, dark: 0.45 });
  const titles = {
    general: [
      'Генерал от дивана',
      'Мышей докладывают лично',
      'Кот действительной службы',
      'Ловил, наградили',
      'Инспектор подвалов',
      'Мурлычет не всем',
    ],
    admiral: [
      'Адмирал блюдца',
      'Воды не любит, флотом командует',
      'Кот открыл залив и лёг',
      'Капитан дальнего окна',
      'Полный назад',
      'Эскадра подождёт',
    ],
    noble: [
      'Его светлость и сельдь',
      'Кот с сельдью, неизвестный мастер',
      'Рыба была дарственная',
      'Наследник кухни',
      'Портрет до ужина',
      'Сельдь позировала дольше',
    ],
  }[v];
  return doc(
    r,
    titles,
    ['холст, масло, шерсть', 'портрет в мундире, лак', 'холст, масло, валерьяна'],
    ['cat', v === 'general' && 'red', v === 'admiral' && 'moon', v === 'noble' && 'fish'],
  );
}

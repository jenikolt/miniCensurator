// Батальное полотно канцелярии.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { horse } from './animals.ts';
import { fence, maria, orb, person, tractor } from './figures.ts';
import {
  al,
  at,
  dab,
  dabs,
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
  ramp,
  smooth,
  text,
  variant,
} from './kit.ts';

// ─────────── батальное полотно ───────────
export function battle(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { charge: ['horse'], siege: ['horse', 'fence'], armor: ['horse', 'tractor'], night: ['horse', 'moon'] }),
    night = v === 'night',
    S = night
      ? ['#10182c', '#26344e', '#4a5a6c', '#8a8a7a']
      : r.pick([
          ['#5a6a78', '#a8a08a', '#d9b87a', '#e8cf98'],
          ['#4a4a5e', '#a8705a', '#e0a060', '#f0cf8a'],
        ]),
    G = night ? ['#1f2a2c', '#2f3a34', '#16201f'] : ['#8a7444', '#6f6236', '#4f4a2a'],
    f = noise(r),
    hz = h * 0.44;
  fill(c, w, h, lin(c, 0, 0, 0, hz + 20, ...S));
  dabs(
    c,
    r,
    [0, 0, w, hz],
    200,
    110,
    28,
    (x, y) => ramp(S, y / hz + r.float(-0.15, 0.15)),
    (x, y) => Math.sin(x / 170 + y / 90) * 0.4 - 0.2,
    0.6,
  );
  if (night) {
    orb(c, w * 0.22, h * 0.13, 50, '#f0e6c0', '#c9d0c0', 4);
    maria(c, w * 0.22, h * 0.13, 50);
  }
  const smoke = (x: number, y: number, R: number, n: number, cols: readonly string[]) => {
    for (let i = 0; i < n; i++) {
      const [X, Y, q] = [x + r.float(-1, 1) * R, y + r.float(-0.7, 0.5) * R, R * r.float(0.25, 0.6)];
      dot(c, X, Y, q, rad(c, X - q * 0.3, Y - q * 0.4, 0, q, al(cols[0]!, 0.75), al(cols[1]!, 0.4), al(cols[1]!, 0)));
    }
  };
  const smk = night ? ['#7a8490', '#3a4454'] : ['#f2e6cc', '#a89a88'];
  smoke(w * 0.75, hz * 0.7, 150, 16, smk);
  smoke(w * 0.3, hz * 0.85, 110, 12, smk);
  // цитадель вражеского отдела
  at(c, w * 0.8, hz + 14, 1, 0, () => {
    const wl = night ? '#2a3442' : '#a89878';
    for (const [x, W, H] of [
      [-90, 40, 130],
      [-50, 100, 86],
      [50, 40, 150],
    ] as const) {
      c.fillStyle = lin(c, x, 0, x + W, 0, lit(wl, 0.15), lit(wl, -0.35));
      c.fillRect(x, -H, W, H);
      for (let i = 0; i < W / 14; i++) c.fillRect(x + i * 14, -H - 9, 8, 10);
      for (let y = 20; y < H - 10; y += 26)
        for (let q = 10; q < W - 8; q += 20) {
          c.fillStyle = r.chance(0.4) ? '#f0b84a' : lit(wl, -0.65);
          c.fillRect(x + q, -H + y, 7, 11);
          c.fillStyle = lit(wl, -0.2);
        }
    }
    line(
      c,
      [
        [70, -160],
        [70, -214],
      ],
      '#2a1c14',
      3,
    );
    smooth(c, [
      [70, -214],
      [96, -220],
      [120, -208],
      [118, -186],
      [96, -194],
      [70, -186],
    ]);
    paint(c, '#f2ead4', '#2a1c14', 1.2);
    text(c, 'ОТДЕЛ № 2', 0, -40, 'osw', 17, lit(wl, -0.7), 90);
  });
  // поле
  c.beginPath();
  c.moveTo(0, h);
  for (let x = 0; x <= w + 10; x += 10) c.lineTo(x, hz + 14 - 22 * f(x / 120, 3));
  c.lineTo(w, h);
  paint(c, lin(c, 0, hz, 0, h, ...G));
  dabs(
    c,
    r,
    [0, hz + 20, w, h - hz],
    230,
    80,
    16,
    () => jit(r, r.pick(G), 0.16),
    x => (x - w / 2) / 1400,
    0.7,
  );
  // полки: писари под копирку, с зонтами
  const troop = (x0: number, y0: number, cols: number, rows: number, s: number, coat: string, flip: boolean) => {
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const [x, y, q] = [x0 + (i * 34 + (j % 2) * 15 + r.float(-3, 3)) * s, y0 + j * 26 * s, s * (0.62 + j * 0.03)];
        at(
          c,
          x,
          y,
          q,
          0,
          () => {
            limb(
              c,
              [
                [-7, -26],
                [-13, 0],
              ],
              [8, 6],
              '#1c1816',
            );
            limb(
              c,
              [
                [6, -26],
                [13, 0],
              ],
              [8, 6],
              '#1c1816',
            );
            smooth(c, [
              [-13, -78],
              [13, -78],
              [16, -22],
              [-16, -22],
            ]);
            paint(c, jit(r, coat, 0.12), '#1c1816', 1.6);
            dot(c, 0, -90, 9, '#d9a680', 10);
            dot(c, 0, -98, 10, '#1c1816', 5);
            line(
              c,
              [
                [11, -62],
                [30, -78],
                [62, -132],
              ],
              '#1c1816',
              4,
            );
            // перо наперевес
            limb(
              c,
              [
                [48, -112],
                [66, -138],
                [80, -150],
              ],
              [3, 12, 1],
              '#f2ead4',
            );
          },
          flip,
        );
      }
  };
  troop(w * 0.5, hz + 52, 9, 2, 0.75, '#4a5a78', true);
  troop(w * 0.02, hz + 66, 8, 2, 0.8, '#8e3324', false);
  if (v === 'siege') {
    fence(c, r, w * 0.34, h * 0.63, w + 20, h * 0.6, 92, ['#8a6a44', '#a07e54', '#6f5436'], '#20140c');
    for (const [x, t] of [
      [0.55, 0.14],
      [0.8, 0.16],
    ] as const)
      at(c, w * x, h * 0.655, 1, t, () => {
        for (const q of [-13, 13])
          line(
            c,
            [
              [q, 0],
              [q, -170],
            ],
            '#5a3c20',
            6,
          );
        for (let i = 1; i < 8; i++)
          line(
            c,
            [
              [-13, -i * 21],
              [13, -i * 21],
            ],
            '#5a3c20',
            4.5,
          );
        at(c, 0, -64, 0.72, 0, () => person(c, { coat: '#8e3324', dark: '#1c1816', hat: 0, back: true }));
      });
  }
  if (v === 'armor')
    at(
      c,
      w * 0.76,
      h * 0.665,
      1.75,
      0.03,
      () => {
        dot(c, 0, 0, 108, 'rgba(20,12,6,.45)', 11);
        tractor(c, { body: '#5a6a40', dark: '#1a1816', hub: '#a88a4a', man: '#d9a680' });
        limb(
          c,
          [
            [60, -70],
            [130, -84],
          ],
          [10, 8],
          '#2a2826',
        );
      },
      true,
    );
  troop(w * 0.44, h * 0.71, 7, 2, 1.08, '#4a5a78', true);
  // пушка стреляет входящими
  at(c, w * 0.12, h * 0.71, 1.1, 0, () => {
    limb(
      c,
      [
        [-34, -30],
        [34, -50],
        [104, -72],
      ],
      [36, 31, 27],
      lin(c, 0, -80, 0, -20, '#d9b05a', '#6b4a1c'),
    );
    dot(c, 0, -26, 31, '#3a2616');
    dot(c, 0, -26, 23, '#7a5630');
    for (let i = 0; i < 8; i++)
      line(
        c,
        [
          [0, -26],
          [Math.cos(i * 0.785) * 28, -26 + Math.sin(i * 0.785) * 28],
        ],
        '#3a2616',
        4,
      );
    limb(
      c,
      [
        [-10, -20],
        [-80, 0],
      ],
      [12, 8],
      '#3a2616',
    );
  });
  smoke(w * 0.36, h * 0.6, 92, 13, smk);
  dot(c, w * 0.27, h * 0.625, 46, rad(c, w * 0.27, h * 0.625, 2, 46, '#fff2b8', 'rgba(250,170,60,.75)', 'rgba(250,120,40,0)'));
  const sheetAt = (x: number, y: number, s: number, rot: number) =>
    at(c, x, y, s, rot, () => {
      smooth(c, [
        [-17, -23],
        [3, -20],
        [18, -25],
        [16, 22],
        [-2, 18],
        [-18, 24],
      ]);
      paint(c, lin(c, -18, -20, 18, 20, '#fdf6e0', '#c9bb98'), 'rgba(40,26,14,.7)', 1.4);
      for (let i = 0; i < 5; i++)
        line(
          c,
          [
            [-11, -13 + i * 6.6],
            [r.float(5, 11), -13 + i * 6.6],
          ],
          'rgba(40,26,14,.5)',
          1.3,
        );
    });
  for (let i = 0; i < 26; i++) {
    const t = r.next();
    sheetAt(w * (0.3 + t * 0.66), h * (0.6 - Math.sin(t * 2.6) * 0.36) + r.float(-50, 50), r.float(0.35, 0.8), r.float(0, 6));
  }
  // полководец
  const hx = w * 0.52,
    hy = h * 0.95;
  dot(c, hx - 20, hy + 2, 190, 'rgba(16,10,6,.5)', 20);
  const [hc, hd, hl] = r.pick([
    ['#e2d8c4', '#8a7a68', '#fffaf0'],
    ['#6b3a22', '#2a1610', '#c98a5a'],
    ['#2a2628', '#0f0d10', '#7a7278'],
  ] as const);
  at(c, hx, hy, 2.75, 0, () => {
    horse(c, 'rear', lin(c, -40, -110, 40, -20, lit(hc, 0.15), hc, lit(hc, -0.35)), hd, hl);
    at(c, -62, -80, 0.84, -0.16, () => {
      // чепрак и сапог
      poly(c, [
        [-22, 8],
        [16, 2],
        [22, 26],
        [-14, 34],
      ]);
      paint(c, '#8e2418', '#e0b64a', 2.4);
      limb(
        c,
        [
          [-2, 2],
          [16, 20],
          [10, 44],
        ],
        [16, 12, 9],
        '#ece2cc',
      );
      limb(
        c,
        [
          [14, 24],
          [11, 40],
          [20, 48],
        ],
        [11, 10, 5],
        '#171212',
      );
      smooth(c, [
        [-14, -40],
        [12, -40],
        [16, 6],
        [-16, 8],
      ]);
      paint(c, lin(c, -16, 0, 16, 0, '#3f5a80', '#1f2f4a'), '#120e10', 1.6);
      poly(c, [
        [-12, -38],
        [-6, -40],
        [16, 2],
        [10, 5],
      ]);
      paint(c, '#b8301f');
      for (let i = 0; i < 6; i++) dot(c, 5 + (i % 3) * 4, -28 + Math.floor(i / 3) * 6, 2, '#f0c860');
      for (const s of [-1, 1]) dot(c, s * 14, -38, 6, '#e0b64a', 3.6);
      // лицо уверено в тыле
      ell(c, 0, -54, 10, 12);
      paint(c, rad(c, -3, -58, 1, 15, '#f4cfa4', '#d9a07a', '#a8684a'), '#2a1814', 1.2);
      dot(c, 5, -56, 1.5, '#120e10');
      line(
        c,
        [
          [1, -61],
          [9, -59],
        ],
        '#2a1814',
        2,
      );
      limb(
        c,
        [
          [0, -48],
          [6, -50],
          [13, -47],
        ],
        [3, 5, 1.5],
        '#2a1814',
      );
      smooth(c, [
        [-22, -62],
        [0, -82],
        [22, -62],
        [0, -66],
      ]);
      paint(c, '#1f1c26', '#e0b64a', 1.6);
      limb(
        c,
        [
          [0, -78],
          [-10, -92],
          [-26, -88],
        ],
        [4, 9, 2],
        '#f6f0de',
      );
      // указует пером
      limb(
        c,
        [
          [12, -34],
          [32, -46],
          [50, -56],
        ],
        [11, 9, 7],
        '#2f4668',
      );
      dot(c, 52, -57, 5, '#e6b48c');
      line(
        c,
        [
          [48, -50],
          [68, -86],
        ],
        '#e0b64a',
        2,
      );
      limb(
        c,
        [
          [56, -66],
          [74, -98],
          [86, -112],
        ],
        [3, 15, 1.5],
        '#fdf6e4',
      );
    });
  });
  // павшие папки
  for (let i = 0; i < 8; i++)
    at(c, w * (i < 4 ? 0.04 + i * 0.07 : 0.6 + (i - 4) * 0.12) + r.float(-10, 10), h * r.float(0.88, 0.97), 1, r.float(-0.7, 0.7), () => {
      poly(c, [
        [-40, -13],
        [-12, -13],
        [-6, -19],
        [40, -19],
        [42, 17],
        [-40, 17],
      ]);
      paint(c, jit(r, r.pick(['#b8864a', '#8e3324', '#5a6a78']), 0.12), '#20140c', 2);
      c.fillStyle = '#f0e4c6';
      c.fillRect(-16, -8, 34, 13);
      text(c, 'ДЕЛО', 1, 3, 'osw', 11, '#20140c');
    });
  for (let i = 0; i < 9; i++) sheetAt(r.float(0, w), h * r.float(0.8, 0.99), 0.85, r.float(0, 6));
  for (let i = 0; i < 40; i++) dab(c, r, r.float(0, w), r.float(h * 0.93, h), -0.1, 60, 12, r.pick(G), 0.35);
  oil(c, w, h, r, { cracks: 0.5, brush: 0.42, dark: 0.45 });
  const titles = {
    charge: [
      'Битва за третий квартал',
      'Наступление на соседний отдел',
      'Генерал атакует по факсимиле',
      'Первый залп входящих',
      'Сражение у отдела № 2',
      'Победили обе стороны, обе в отчёте',
    ],
    siege: [
      'Штурм забора, доски держатся',
      'Осада закрытого двора',
      'Взятие забора вопреки щели',
      'Лестницы поданы с опозданием',
      'Доблесть против штакетника',
    ],
    armor: [
      'Прорыв тракторной бригады',
      'Бронетехника с поля',
      'Тяжёлая артиллерия, посевная',
      'Трактор решает исход',
      'Атака до обеда, пахота после',
    ],
    night: [
      'Ночная вылазка бухгалтерии',
      'Бой при луне за канцтовары',
      'Внезапность согласована',
      'Луна видела, но не подпишет',
      'Сверхурочное сражение',
    ],
  }[v];
  return doc(
    r,
    titles,
    ['батальное полотно, масло', 'холст, масло, 4 на 6 метров', 'масло, порох, чернила'],
    ['horse', v === 'siege' && 'fence', v === 'armor' && 'tractor', night && 'moon'],
  );
}

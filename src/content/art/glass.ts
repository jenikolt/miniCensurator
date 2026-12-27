// Пуантилизм и витраж.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { fish, fishPath, pigeon } from './animals.ts';
import { bottlePath, fence, person, queue } from './figures.ts';
import {
  TAU,
  at,
  doc,
  dot,
  ell,
  fill,
  jit,
  limb,
  lin,
  line,
  lit,
  paint,
  poly,
  rad,
  rgb,
  sampled,
  smooth,
  tex,
  text,
  variant,
  vignette,
} from './kit.ts';
import type { Pal, Pt } from './kit.ts';

// ─────────── пуантилизм ───────────
export function points(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      sunday: ['queue', 'sun', 'tree', 'fence'],
      grove: ['birch', 'tree', 'fence', 'sun'],
      pier: ['moon', 'fish'],
    }),
    night = v === 'pier',
    hz = h * (night ? 0.42 : 0.38),
    K = 8,
    n = Math.ceil(w / K),
    m = Math.ceil(h / K);
  const [px, img] = sampled(n * 2, m * 2, n * K, m * K, c => {
    fill(c, w, h, night ? lin(c, 0, 0, 0, hz, '#1c2a5e', '#4a5c9a', '#8a7fae') : lin(c, 0, 0, 0, hz, '#6fa6cf', '#b9d6dc', '#f4e2b0'));
    const orbX = w * r.pick([0.24, 0.74]);
    if (night) {
      dot(c, orbX, h * 0.17, 100, 'rgba(200,205,220,.35)');
      dot(c, orbX, h * 0.17, 58, '#f8efc4');
      c.fillStyle = lin(c, 0, hz, 0, h, '#5b6ba6', '#22346e', '#141f48');
      c.fillRect(0, hz, w, h);
      for (let i = 0; i < 26; i++) {
        c.fillStyle = 'rgba(250,236,180,.85)';
        c.fillRect(orbX - r.float(8, 20 + i * 3.4), hz + 6 + i * 13, r.float(20, 40 + i * 5), 7);
      }
      // рыба выглядывает из воды и тоже ждёт
      at(c, w * 0.62, h * 0.66, 2, 0.5, () => fish(c, { col: '#a9b6d0', dark: '#39478a', ink: '#141a3a', scales: false }), true);
      dot(c, w * 0.76, h * 0.77, 130, 'rgba(60,80,150,.85)', 26);
      c.fillStyle = '#2b2348';
      poly(c, [
        [0, h * 0.8],
        [w, h * 0.87],
        [w, h],
        [0, h],
      ]);
      c.fill();
      for (let i = 0; i < 12; i++)
        line(
          c,
          [
            [i * 66, h * 0.8 + i * 5.4],
            [i * 60 - 14, h],
          ],
          '#4d3f6e',
          5,
        );
      at(c, w * 0.22, h * 0.86, 2.3, 0, () => person(c, { coat: '#6b2f4a', dark: '#120e24', hat: 1, bag: 1, back: true }));
      line(
        c,
        [
          [w * 0.27, h * 0.78],
          [w * 0.34, h * 0.62],
          [w * 0.42, h * 0.5],
        ],
        '#120e24',
        6,
      );
      line(
        c,
        [
          [w * 0.42, h * 0.5],
          [w * 0.4, h * 0.57],
        ],
        '#e8e4f4',
        3,
      );
    } else {
      dot(c, orbX, h * 0.13, 84, 'rgba(255,226,140,.6)');
      dot(c, orbX, h * 0.13, 48, '#fff0a8');
      c.fillStyle = lin(c, 0, hz, 0, h, '#a8c46a', '#7aa548', '#4f8240');
      c.fillRect(0, hz, w, h);
      poly(c, [
        [0, hz],
        [w * 0.7, hz],
        [w * 0.2, h * 0.52],
        [0, h * 0.56],
      ]);
      paint(c, '#6d9ec4');
      poly(c, [
        [w * 0.62, hz + 8],
        [w * 0.7, hz + 8],
        [w * 0.95, h],
        [w * 0.1, h],
      ]);
      paint(c, '#ecd7a0');
      const crown = (x: number, y: number, R: number) => {
        limb(
          c,
          [
            [x, y],
            [x + 6, y - R],
            [x, y - R * 2],
          ],
          [R * 0.3, R * 0.2, R * 0.1],
          '#5b3a4a',
        );
        for (let i = 0; i < 8; i++)
          dot(
            c,
            x + r.float(-R, R) * 0.75,
            y - R * 1.9 + r.float(-R, R) * 0.6,
            R * r.float(0.35, 0.6),
            r.pick(['#3f7a3c', '#5f9a3e', '#2c5c4a', '#8fb84a']),
          );
        dot(c, x + R * 0.6, y + 6, R * 1.2, 'rgba(50,70,110,.55)', R * 0.16);
      };
      if (v === 'sunday') {
        fence(c, r, 0, hz + 46, w * 0.6, hz + 30, 62, ['#e8e0cc', '#cfc4b8'], '#57506a');
        crown(w * 0.13, h * 0.6, 92);
        crown(w * 0.9, h * 0.54, 74);
        // киоск закрыт, очередь стоит
        c.fillStyle = '#c4553a';
        c.fillRect(w * 0.6, hz - 26, 108, 104);
        poly(c, [
          [w * 0.58, hz - 24],
          [w * 0.6 + 54, hz - 74],
          [w * 0.62 + 108, hz - 24],
        ]);
        paint(c, '#e6b84a');
        c.fillStyle = '#4a3a5c';
        c.fillRect(w * 0.6 + 22, hz + 2, 64, 36);
        queue(
          c,
          r,
          [w * 0.64, hz + 90],
          [w * 0.27, h * 0.95],
          7,
          0.85,
          2.7,
          ['#5a3f7a', '#b5442f', '#2f5f8a', '#c98a3a', '#3f6b4a', '#7a2f4a'],
          '#262040',
          '#f0bf94',
          true,
        );
      } else {
        fence(c, r, 0, h * 0.62, w, h * 0.57, 96, ['#c9a878', '#a98a6a', '#d9bd90'], '#4a3a5c');
        const xs = [0.12, 0.3, 0.55, 0.78, 0.93];
        xs.forEach((x, i) => {
          const b = h * (i % 2 ? 0.74 : 0.92),
            t = i % 2 ? 24 : 36;
          limb(
            c,
            [
              [w * x, b],
              [w * x + 8, b * 0.5],
              [w * x - 6, -20],
            ],
            [t, t * 0.8, t * 0.5],
            '#f6f2e6',
          );
          limb(
            c,
            [
              [w * x + t * 0.34, b],
              [w * x + 8 + t * 0.26, b * 0.5],
              [w * x - 4, -20],
            ],
            [t * 0.35, t * 0.3, 3],
            '#9aa0c4',
          );
          for (let y = 0; y < b; y += r.float(34, 74)) {
            c.fillStyle = '#2b2440';
            c.fillRect(w * x + (r.chance(0.5) ? -t * 0.42 : 2), y, t * 0.5, 9);
          }
          for (let k = 0; k < 12; k++)
            dot(
              c,
              w * x + r.float(-100, 100),
              r.float(0, h * 0.27),
              r.float(18, 38),
              r.pick(['#8fb84a', '#c9c24a', '#5f9a3e', '#e0b040']),
              14,
              0.5,
            );
          dot(c, w * x + 40, b + 4, 74, 'rgba(60,70,120,.6)', 9);
        });
        at(c, w * 0.42, h * 0.84, 2.1, 0, () => person(c, { coat: '#b5442f', dark: '#262040', hat: 1, bag: 1, back: true }));
      }
    }
  });
  // грунт — тот же эскиз крупно, поверх точки чистого цвета
  c.drawImage(img, 0, 0, n * K, m * K);
  const buckets = new Map<string, number[]>(),
    q = (k: number) => Math.max(0, Math.min(255, Math.round(k / 22) * 22));
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      const X = j * K + r.float(1, 7),
        Y = i * K + r.float(1, 7),
        p = px((X / K) * 2, (Y / K) * 2),
        z = r.next(),
        // раздельный мазок: каждая четвёртая точка уходит в дополнительный цвет
        d: readonly number[] = z < 0.13 ? [46, 12, -52] : z < 0.26 ? [-40, -10, 56] : z < 0.36 ? [34, 34, 26] : [0, 0, 0],
        key = `${q(p[0] + d[0]!)},${q(p[1] + d[1]!)},${q(p[2] + d[2]!)}`;
      let b = buckets.get(key);
      if (!b) buckets.set(key, (b = []));
      b.push(X, Y, r.float(2.9, 4.9));
    }
  for (const [key, b] of buckets) {
    c.fillStyle = `rgb(${key})`;
    c.beginPath();
    for (let i = 0; i < b.length; i += 3) {
      c.moveTo(b[i]! + b[i + 2]!, b[i + 1]!);
      c.arc(b[i]!, b[i + 1]!, b[i + 2]!, 0, TAU);
    }
    c.fill();
  }
  tex(c, w, h, 'grain', 0.35);
  vignette(c, w, h, 0.18, '30,20,60');
  const titles = {
    sunday: [
      'Воскресенье у закрытого киоска',
      'Точка в точку за хлебом',
      'Отдых по талонам',
      'Очередь, вид в точках',
      'Терпение, 10 000 мазков',
      'Обед с часу до вечера',
    ],
    grove: [
      'Берёзы в точку',
      'Роща до инвентаризации',
      'Прогулка вдоль чужого забора',
      'Свет и доски',
      'Человек дошёл до забора',
      'Утро, местами',
    ],
    pier: [
      'Клюнуло после работы',
      'Рыба поймала взгляд',
      'Рыбалка без разрешения',
      'Лунная дорожка на ремонте',
      'Удочка не нужна',
      'Свидание с рыбой',
    ],
  }[v];
  return doc(
    r,
    titles,
    ['пуантилизм, масло, терпение', 'раздельный мазок, 10 000 точек', 'точки, холст'],
    v === 'sunday' ? ['queue', 'sun', 'tree', 'fence'] : v === 'grove' ? ['birch', 'tree', 'fence', 'sun'] : ['moon', 'fish'],
  );
}

// ─────────── витраж ───────────
export function glass(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      fish: ['fish', 'circles'],
      pigeon: ['pigeon', 'sun'],
      cat: ['cat', 'moon'],
      bottle: ['bottle', 'sun', 'red'],
    }),
    B: Pal = {
      fish: ['#1d5f7a', '#2f8a96', '#174062', '#5fb3a8', '#24508f', '#3aa0b0'],
      pigeon: ['#e0a63a', '#eec76a', '#d98234', '#7fb0c4', '#c9603a', '#f0dca0'],
      cat: ['#28306e', '#3b3f8f', '#1c2352', '#5a4a94', '#2f5f9a', '#472e74'],
      bottle: ['#a8281c', '#c7402a', '#8a1820', '#d96a2c', '#b8321f', '#701420'],
    }[v],
    lead = '#15120f',
    n = 9,
    m = 12,
    g = Array.from({ length: (n + 1) * (m + 1) }, (_, i): Pt => {
      const x = i % (n + 1),
        y = Math.floor(i / (n + 1));
      return [(x / n) * w + (x % n ? r.float(-24, 24) : 0), (y / m) * h + (y % m ? r.float(-22, 22) : 0)];
    });
  fill(c, w, h, lead);
  c.lineJoin = c.lineCap = 'round';
  const pane = (col: string, lw = 6.5, cx = w / 2, cy = h / 2) => {
    paint(c, rad(c, cx, cy, 10, 420, lit(col, 0.4), [0.45, lit(col, 0.06)], [1, lit(col, -0.28)]), lead, lw);
  };
  for (let y = 0; y < m; y++)
    for (let x = 0; x < n; x++) {
      const i = y * (n + 1) + x,
        q = [g[i]!, g[i + 1]!, g[i + n + 2]!, g[i + n + 1]!] as const;
      for (const t of r.chance(0.45)
        ? [q]
        : r.chance(0.5)
          ? [
              [q[0], q[1], q[2]],
              [q[0], q[2], q[3]],
            ]
          : [
              [q[0], q[1], q[3]],
              [q[1], q[2], q[3]],
            ]) {
        poly(c, t);
        pane(jit(r, r.pick(B), 0.12));
      }
    }
  const sun = (x: number, y: number, R: number, cols: Pal, k: number) => {
    for (let i = 0; i < k; i++) {
      const [a, b] = [(i / k) * TAU, ((i + 1) / k) * TAU];
      poly(c, [
        [x + Math.cos(a) * R, y + Math.sin(a) * R],
        [x + Math.cos((a + b) / 2) * R * (i % 2 ? 1.9 : 1.55), y + Math.sin((a + b) / 2) * R * (i % 2 ? 1.9 : 1.55)],
        [x + Math.cos(b) * R, y + Math.sin(b) * R],
      ]);
      pane(cols[i % 2]!, 6, x, y);
    }
    ell(c, x, y, R);
    pane(cols[2]!, 8, x, y);
  };
  /** Свинцовые перемычки внутри фигуры. */
  const cuts = (path: () => void, ls: readonly (readonly Pt[])[], lw: number) => {
    c.save();
    path();
    c.clip();
    for (const l of ls) line(c, l, lead, lw, true);
    c.restore();
  };
  if (v === 'fish') {
    for (let i = 0; i < 9; i++) {
      const [x, y, R] = [w * r.float(0.12, 0.88), h * r.float(0.06, 0.3) + (i % 2) * h * 0.55, r.float(18, 46)];
      ell(c, x, y, R);
      pane(r.pick(['#bfe3d8', '#8fd0cc', '#e8f0d0']), 6, x, y);
    }
    [0.34, 0.64].forEach((y, i) =>
      at(
        c,
        w * 0.5,
        h * y,
        2.9,
        i ? 0.12 : -0.12,
        () => {
          const P = i ? ['#e2a03a', '#c9502c', '#f2d684'] : ['#d6552f', '#e9b045', '#f4e0a4'];
          smooth(c, [
            [40, -20],
            [14, -52],
            [-24, -40],
            [-34, -18],
          ]);
          pane(P[1]!, 2.6, 0, 0);
          smooth(c, [
            [20, 22],
            [-6, 50],
            [-20, 20],
          ]);
          pane(P[1]!, 2.6, 0, 0);
          fishPath(c);
          paint(c, lin(c, 0, -34, 0, 34, P[0]!, P[2]!, P[1]!), lead, 3);
          cuts(
            () => fishPath(c),
            [
              [
                [52, -40],
                [42, 0],
                [52, 40],
              ],
              [
                [20, -40],
                [8, 0],
                [20, 40],
              ],
              [
                [-12, -40],
                [-24, 0],
                [-12, 40],
              ],
              [
                [-42, -40],
                [-52, 0],
                [-42, 40],
              ],
              [
                [-100, 0],
                [40, -2],
              ],
              [
                [-64, -30],
                [-60, 0],
                [-64, 30],
              ],
            ],
            2.4,
          );
          dot(c, 68, -8, 8, '#f7f0d8');
          paint(c, null, lead, 2.4);
          dot(c, 69, -7, 4, lead);
        },
        i === 1,
      ),
    );
  } else if (v === 'pigeon') {
    sun(w * 0.5, h * 0.3, 104, ['#d9482c', '#f0b83c', '#fbe9a6'], 18);
    at(c, w * 0.52, h * 0.84, 5.7, 0, () => {
      const body: Pt[] = [
          [-24, -26],
          [-10, -36],
          [8, -42],
          [12, -52],
          [19, -59],
          [27, -56],
          [28, -47],
          [25, -36],
          [22, -22],
          [8, -11],
          [-12, -13],
        ],
        wing: Pt[] = [
          [7, -36],
          [0, -38],
          [-20, -28],
          [-40, -14],
          [-20, -14],
          [2, -20],
        ];
      poly(c, [
        [-18, -26],
        [-52, -12],
        [-46, -4],
        [-14, -14],
      ]);
      pane('#4c6f96', 1.3, 0, -20);
      smooth(c, body);
      paint(c, lin(c, 0, -60, 0, -10, '#6fa89a', '#9ec0d4', '#e6eef0'), lead, 1.4);
      cuts(
        () => smooth(c, body),
        [
          [
            [8, -46],
            [20, -42],
            [30, -44],
          ],
          [
            [4, -36],
            [16, -30],
            [30, -32],
          ],
          [
            [14, -30],
            [12, -10],
          ],
        ],
        1.1,
      );
      smooth(c, wing);
      pane('#5f86b8', 1.4, -8, -26);
      cuts(
        () => smooth(c, wing),
        [
          [
            [-8, -38],
            [-14, -12],
          ],
          [
            [0, -40],
            [-4, -14],
          ],
          [
            [-18, -32],
            [-26, -10],
          ],
        ],
        1,
      );
      poly(c, [
        [28, -53],
        [38, -49],
        [28, -47],
      ]);
      pane('#e0a63a', 1.1, 30, -50);
      dot(c, 22, -52, 2.8, '#f2c43c');
      paint(c, null, lead, 1);
      dot(c, 22, -52, 1.2, lead);
      for (const x of [-1, 7])
        line(
          c,
          [
            [x, -12],
            [x, 0],
          ],
          lead,
          2,
        );
      // несёт бумагу
      at(c, 41, -44, 1, 0.16, () => {
        poly(c, [
          [-7, -3],
          [9, -3],
          [9, 17],
          [-7, 17],
        ]);
        paint(c, '#fbf6e2', lead, 1.2);
        for (let i = 0; i < 4; i++)
          line(
            c,
            [
              [-4, 2 + i * 3.4],
              [6, 2 + i * 3.4],
            ],
            '#8a8474',
            0.8,
          );
      });
    });
    c.fillStyle = lead;
    c.fillRect(0, h * 0.84, w, 14);
  } else if (v === 'cat') {
    ell(c, w * 0.56, h * 0.31, 222);
    pane('#e9d68a', 9, w * 0.56, h * 0.31);
    for (const [x, y, q] of [
      [-30, -160, 34],
      [70, -120, 24],
      [170, -20, 30],
    ] as const) {
      ell(c, w * 0.56 + x, h * 0.31 + y, q, q * 0.8);
      paint(c, '#cdb566', lead, 4);
    }
    at(c, w * 0.42, h * 0.86, 5, 0, () => {
      limb(
        c,
        [
          [22, -8],
          [46, -6],
          [56, -24],
          [44, -42],
        ],
        [14, 13, 11, 6],
      );
      pane('#c9602a', 1.6, 20, -20);
      const body: Pt[] = [
        [0, -70],
        [20, -58],
        [31, -26],
        [32, -4],
        [12, 0],
        [-12, 0],
        [-32, -4],
        [-31, -26],
        [-20, -58],
      ];
      smooth(c, body);
      paint(c, rad(c, 0, -30, 4, 50, '#f3b25a', '#d9722c', '#a83e1c'), lead, 1.7);
      cuts(
        () => smooth(c, body),
        [
          [
            [-40, -44],
            [0, -36],
            [40, -44],
          ],
          [
            [-40, -18],
            [-14, -22],
            [-8, 4],
          ],
          [
            [40, -18],
            [14, -22],
            [8, 4],
          ],
          [
            [0, -36],
            [0, 0],
          ],
        ],
        1.3,
      );
      at(c, 0, -74, 0.62, 0, () => {
        for (const s of [-1, 1]) {
          poly(c, [
            [s * 46, -10],
            [s * 47, -66],
            [s * 12, -42],
          ]);
          pane('#e08a3a', 2.6, 0, 0);
        }
        const head: Pt[] = [
          [0, -46],
          [30, -42],
          [50, -18],
          [52, 12],
          [34, 36],
          [0, 44],
          [-34, 36],
          [-52, 12],
          [-50, -18],
          [-30, -42],
        ];
        smooth(c, head);
        paint(c, rad(c, 0, 10, 4, 60, '#fbdc9a', '#e8963e', '#b8521f'), lead, 2.8);
        cuts(
          () => smooth(c, head),
          [
            [
              [0, -50],
              [0, 8],
            ],
            [
              [-60, 16],
              [-14, 14],
              [0, 22],
              [14, 14],
              [60, 16],
            ],
            [
              [0, 22],
              [0, 50],
            ],
          ],
          2,
        );
        for (const s of [-1, 1]) {
          ell(c, s * 23, -6, 13, 9, s * 0.25);
          paint(c, '#c8e04a', lead, 2.4);
          dot(c, s * 23, -6, 2.8, lead, 8);
        }
        poly(c, [
          [-8, 10],
          [8, 10],
          [0, 20],
        ]);
        paint(c, '#c8322a', lead, 2);
      });
    });
    c.fillStyle = lead;
    c.fillRect(0, h * 0.855, w, 13);
  } else {
    sun(w * 0.5, h * 0.36, 150, ['#f0b83c', '#e07a2c', '#fbe9a6'], 16);
    at(c, w * 0.5, h * 0.88, 6.6, 0, () => {
      bottlePath(c);
      paint(c, lin(c, -15, 0, 15, 0, '#2f7a4a', '#a9dc9a', '#2c6a44'), lead, 1.5);
      cuts(
        () => bottlePath(c),
        [
          [
            [-20, -56],
            [20, -56],
          ],
          [
            [-20, -18],
            [20, -18],
          ],
          [
            [-2, -56],
            [2, -80],
          ],
          [
            [-8, 4],
            [-2, -18],
          ],
        ],
        1.1,
      );
      c.fillStyle = '#f7ecc4';
      c.fillRect(-14, -48, 28, 24);
      c.strokeStyle = lead;
      c.lineWidth = 1.2;
      c.strokeRect(-14, -48, 28, 24);
      text(c, r.pick(['НЕЛЬЗЯ', 'СРЕДСТВО', 'ВЕЩДОК']), 0, -33, 'osw', 9, '#8a1820', 24);
      poly(c, [
        [-5, -96],
        [5, -96],
        [4, -103],
        [-4, -103],
      ]);
      paint(c, '#c98a3a', lead, 1.2);
    });
    c.fillStyle = lead;
    c.fillRect(0, h * 0.875, w, 13);
  }
  // неровное стекло, свет сквозь него
  tex(c, w, h, 'cloud', 0.95, 'overlay', 0.6);
  tex(c, w, h, 'bristle', 0.25, 'overlay', 0.8, 78);
  c.save();
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    const x = w * (0.1 + i * 0.3);
    poly(c, [
      [x, 0],
      [x + 110, 0],
      [x + 330, h],
      [x + 130, h],
    ]);
    c.fillStyle = 'rgba(255,240,200,.055)';
    c.fill();
  }
  c.restore();
  // каменный проём
  const arch = (d: number, begin = true) => {
    if (begin) c.beginPath();
    c.moveTo(d, h - d);
    c.lineTo(d, h * 0.3);
    c.quadraticCurveTo(d, h * 0.06 + d * 0.5, w / 2, d * 0.7);
    c.quadraticCurveTo(w - d, h * 0.06 + d * 0.5, w - d, h * 0.3);
    c.lineTo(w - d, h - d);
    c.closePath();
  };
  c.beginPath();
  c.rect(0, 0, w, h);
  arch(34, false);
  c.fillStyle = lin(c, 0, 0, w, h, '#7d7263', '#5c5247', '#3f372f');
  c.fill('evenodd');
  arch(34);
  paint(c, null, '#0e0b09', 12);
  arch(26);
  paint(c, null, 'rgba(230,214,180,.3)', 3);
  tex(c, w, h, 'grain', 0.55);
  const titles = {
    fish: [
      'Рыбы сквозь стекло',
      'Аквариум при управлении',
      'Две рыбы, один вопрос',
      'Свет проходит, рыба нет',
      'Мокрое дело, стекло',
      'Плывут навстречу проверке',
    ],
    pigeon: [
      'Голубь несёт исходящее',
      'Почта, цветное стекло',
      'Прилетел с уточнениями',
      'Просветление птицы',
      'Входящий № 1',
      'Свет сверху, бумага оттуда же',
    ],
    cat: ['Кот на фоне полной луны', 'Дежурный по ночи', 'Кот, пропускающий свет', 'Прозрачен, но непонятен', 'Хозяин подоконника'],
    bottle: ['Свет в конце бутылки', 'Витраж буфета', 'Вещественное доказательство, цветное', 'Просвечено, пусто', 'Восход над тарой'],
  }[v];
  return doc(
    r,
    titles,
    ['витраж, свинец, сквозняк', 'цветное стекло, свинец', 'витраж служебного входа'],
    {
      fish: ['fish', 'circles'] as Tag[],
      pigeon: ['pigeon', 'sun'] as Tag[],
      cat: ['cat', 'moon'] as Tag[],
      bottle: ['bottle', 'sun', 'red'] as Tag[],
    }[v],
  );
}

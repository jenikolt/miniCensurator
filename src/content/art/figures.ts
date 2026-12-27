// Люди, техника, деревья, вещи.
import type { Rng } from '../../core/rng.ts';
import type { Ctx } from '../../types.ts';
import { TAU, al, dot, ell, jit, limb, line, lit, paint, poly, rad, shaky, smooth, text } from './kit.ts';
import type { Pal, Pt } from './kit.ts';

// ─────────── техника ───────────
/** Трактор, рост 100, ширина 170. */
export function tractor(c: Ctx, o: { body?: string; dark?: string; hub?: string; glass?: string; man?: string } = {}): void {
  const { body = '#b8321f', dark = '#1d1a1a', hub = '#d9a53a', glass = '#bcd0cc' } = o;
  // труба
  c.fillStyle = dark;
  c.fillRect(38, -98, 6, 36);
  c.fillRect(36, -100, 10, 4);
  // кабина
  poly(c, [
    [-46, -98],
    [6, -98],
    [10, -52],
    [-46, -52],
  ]);
  paint(c, glass);
  if (o.man) {
    dot(c, -20, -74, 8, o.man);
    c.fillStyle = dark;
    c.fillRect(-30, -84, 18, 5);
    poly(c, [
      [-34, -52],
      [-30, -65],
      [-10, -65],
      [-4, -52],
    ]);
    paint(c, dark);
  }
  c.strokeStyle = body;
  c.lineWidth = 5;
  poly(c, [
    [-46, -98],
    [5, -98],
    [9, -52],
    [-46, -52],
  ]);
  c.stroke();
  c.fillStyle = body;
  c.fillRect(-53, -103, 66, 7);
  // капот
  smooth(c, [
    [4, -62],
    [60, -60],
    [76, -54],
    [78, -28],
    [70, -24],
    [-40, -24],
    [-48, -54],
    [-30, -60],
  ]);
  paint(c, body);
  c.fillStyle = 'rgba(255,240,210,.35)';
  c.fillRect(12, -58, 52, 4);
  c.fillStyle = dark;
  for (let i = 0; i < 4; i++) c.fillRect(24 + i * 9, -49, 5, 16);
  dot(c, 78, -46, 5, lit(hub, 0.5));
  for (const [x, R] of [
    [-26, 34],
    [58, 20],
  ] as const) {
    dot(c, x, -R, R, dark);
    c.strokeStyle = dark;
    c.lineWidth = 3.4;
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * TAU;
      line(
        c,
        [
          [x + Math.cos(a) * R * 0.9, -R + Math.sin(a) * R * 0.9],
          [x + Math.cos(a + 0.12) * (R + 2.6), -R + Math.sin(a + 0.12) * (R + 2.6)],
        ],
        dark,
        4,
      );
    }
    dot(c, x, -R, R * 0.6, hub);
    dot(c, x, -R, R * 0.44, lit(hub, -0.3));
    dot(c, x, -R, R * 0.16, dark);
  }
}

// ─────────── деревья, забор, вещи ───────────
/** Берёза от (0,0) вверх на высоту H. leaf — палитра листвы, пустая — голая. */
export function birch(
  c: Ctx,
  r: Rng,
  H: number,
  t: number,
  leaf: Pal,
  o: { bark?: string; ink?: string; leaves?: number; size?: number } = {},
): void {
  const { bark = '#ece8db', ink = '#2a2522' } = o,
    b = r.float(-0.05, 0.05) * H,
    axis = (k: number): Pt => [b * Math.sin(k * 2.6) + b * 0.5 * k, -H * k],
    tips: Pt[] = [];
  c.lineCap = 'round';
  for (let i = 0; i < 11; i++) {
    const k = 0.4 + i * 0.056,
      s = i % 2 ? 1 : -1,
      p = axis(k),
      L = H * (0.27 - k * 0.12) * r.float(0.8, 1.2),
      e: Pt = [p[0] + s * L, p[1] - L * r.float(0.3, 0.8)],
      d: Pt = [e[0] + s * L * 0.3, e[1] + L * r.float(0.4, 0.9)];
    limb(c, [p, [(p[0] + e[0]) / 2, (p[1] + e[1]) / 2 - L * 0.12], e, d], [t * 0.3, t * 0.2, t * 0.1, 0.8], ink);
    tips.push(e, [(e[0] + d[0]) / 2, (e[1] + d[1]) / 2], d, [(p[0] + e[0]) / 2, (p[1] + e[1]) / 2]);
  }
  const ks = [0, 0.02, 0.3, 0.6, 0.85, 1];
  limb(c, ks.map(axis), [t * 1.5, t * 1.12, t * 0.95, t * 0.65, t * 0.36, 1.5], bark);
  c.save();
  c.clip();
  limb(
    c,
    ks.map(k => [axis(k)[0] + t * 0.42, axis(k)[1]] as Pt),
    [t, t * 0.6, t * 0.5, t * 0.35, t * 0.2, 1],
    al('#5e6470', 0.42),
  );
  for (let k = r.float(0.01, 0.03); k < 0.95; k += r.float(0.014, 0.05)) {
    const [x, y] = axis(k),
      q = t * (1 - k * 0.6),
      s = r.chance(0.5) ? 1 : -1,
      L = q * r.float(0.25, 0.85);
    poly(c, [
      [x + s * q * 0.6, y - 2 - q * 0.05],
      [x + s * (q * 0.6 - L), y + r.float(-1, 1)],
      [x + s * q * 0.6, y + r.float(2, 3) + q * 0.1],
    ]);
    paint(c, ink);
    if (k < 0.1) dot(c, x + r.float(-q, q) * 0.5, y, q * 0.24, ink, q * 0.12);
  }
  c.restore();
  if (!leaf.length) return;
  const n = o.leaves ?? 190,
    z = o.size ?? Math.max(3.2, H * 0.0105);
  for (let i = 0; i < n; i++) {
    const p = r.pick(tips),
      R = H * 0.055,
      a = r.float(0, TAU),
      q = Math.sqrt(r.next()) * R * 1.35;
    dot(
      c,
      p[0] + Math.cos(a) * q,
      p[1] + Math.sin(a) * q * 1.35 + R * 0.4,
      z * r.float(0.7, 1.35),
      jit(r, r.pick(leaf), 0.22, 0.86),
      z * r.float(0.4, 0.62),
      r.float(0.6, 2.2),
    );
  }
}
/** Забор: штакетник от x0 до x1 высотой H; дыра, кривые доски. */
export function fence(
  c: Ctx,
  r: Rng,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  H: number,
  cols: Pal,
  ink = '#2a1c12',
  gap = true,
): void {
  const n = Math.max(4, Math.round(Math.abs(x1 - x0) / (H * 0.24))),
    hole = gap ? r.int(2, n - 2) : -1,
    P = (i: number): Pt => [x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n],
    w = (Math.abs(x1 - x0) / n) * 0.8;
  for (const k of [0.3, 0.72])
    line(
      c,
      shaky(
        r,
        [
          [x0, y0 - H * k],
          [x1, y1 - H * k],
        ],
        H * 0.012,
        60,
      ),
      lit(cols[0]!, -0.35),
      H * 0.07,
    );
  for (let i = 0; i <= n; i++) {
    if (i === hole) continue;
    const [x, y] = P(i),
      t = r.float(-0.035, 0.035) + (i === hole + 1 ? 0.2 : 0),
      h = H * r.float(0.92, 1.06);
    c.save();
    c.translate(x, y);
    c.rotate(t);
    poly(c, [
      [-w / 2, 2],
      [-w / 2, -h * 0.88],
      [0, -h],
      [w / 2, -h * 0.88],
      [w / 2, 2],
    ]);
    paint(c, jit(r, r.pick(cols), 0.16), al(ink, 0.65), Math.max(1, H * 0.012));
    line(
      c,
      [
        [-w * 0.15, -4],
        [-w * 0.1, -h * 0.8],
      ],
      al(ink, 0.25),
      1.2,
    );
    for (const k of [0.3, 0.72]) dot(c, 0, -H * k, Math.max(1, H * 0.013), ink);
    c.restore();
  }
}
/** Бутылка: дно в (0,0), рост 100. */
export function bottlePath(c: Ctx): void {
  c.beginPath();
  c.moveTo(-14, -2);
  c.lineTo(-14.5, -56);
  c.bezierCurveTo(-14, -70, -5.5, -70, -5, -80);
  c.lineTo(-4.6, -96);
  c.lineTo(4.6, -96);
  c.lineTo(5, -80);
  c.bezierCurveTo(5.5, -70, 14, -70, 14.5, -56);
  c.lineTo(14, -2);
  c.quadraticCurveTo(0, 3, -14, -2);
  c.closePath();
}
/** Конторский человек: рост 100. hat: 0 — кепка, 1 — шляпа, 2 — платок, 3 — ушанка, 4 — лысина. */
export function person(
  c: Ctx,
  o: { coat: string; dark: string; skin?: string; hat?: number; bag?: number; back?: boolean; thin?: number },
): void {
  const { coat, dark, skin = '#d9ab86', hat = 0, bag = 0, thin = 1 } = o,
    lady = hat === 2,
    W = 17 * thin;
  for (const s of [-1, 1]) {
    limb(
      c,
      [
        [s * 6, -26],
        [s * 6.5, -2],
      ],
      lady ? [5, 4.5] : [10, 8],
      lady ? skin : dark,
    );
    dot(c, s * 7 + 1.5, -1.6, 6, dark, 3);
  }
  smooth(
    c,
    lady
      ? [
          [0, -82],
          [W * 0.9, -74],
          [W, -48],
          [W * 1.4, -16],
          [0, -12],
          [-W * 1.4, -16],
          [-W, -48],
          [-W * 0.9, -74],
        ]
      : [
          [0, -82],
          [W, -77],
          [W * 1.05, -48],
          [W * 1.1, -18],
          [0, -15],
          [-W * 1.1, -18],
          [-W * 1.05, -48],
          [-W, -77],
        ],
  );
  paint(c, coat);
  for (const s of [-1, 1]) {
    limb(
      c,
      [
        [s * W * 0.82, -73],
        [s * W * 1.22, -55],
        [s * W * 1.08, -34],
      ],
      [8, 8, 6],
      lit(coat, s > 0 ? -0.22 : 0.08),
    );
    dot(c, s * W * 1.08, -32, 3.3, skin);
  }
  line(
    c,
    [
      [0, -76],
      [0, -20],
    ],
    dark,
    1,
  );
  if (bag) {
    c.fillStyle = dark;
    if (bag === 1) {
      c.fillRect(W * 1.08 - 9, -28, 20, 14);
      c.strokeStyle = dark;
      c.lineWidth = 1.6;
      c.strokeRect(W * 1.08 - 3, -32, 8, 5);
    } else {
      // авоська
      line(
        c,
        [
          [W * 1.08, -32],
          [W * 1.08 - 6, -14],
          [W * 1.08, -8],
          [W * 1.08 + 6, -14],
          [W * 1.08, -32],
        ],
        dark,
        1.2,
      );
      dot(c, W * 1.08, -14, 5, lit(coat, 0.35));
    }
  }
  c.fillStyle = skin;
  c.fillRect(-4, -87, 8, 8);
  dot(c, 0, -91, 8.4, skin, 9.6);
  if (!o.back) {
    for (const s of [-1, 1]) dot(c, s * 3, -91, 1.1, dark);
    line(
      c,
      [
        [-3, -86],
        [3, -86],
      ],
      dark,
      1,
    );
    dot(c, 0, -89, 1.7, lit(skin, -0.2));
  } else if (hat === 4) dot(c, 0, -88, 8.6, dark, 7);
  c.fillStyle = dark;
  if (hat === 0) {
    ell(c, 0, -98, 9.6, 4.6);
    c.fill();
    c.fillRect(o.back ? -9 : -2, -98, o.back ? 18 : 14, 2.8);
  } else if (hat === 1) {
    c.fillRect(-8, -106, 16, 9);
    ell(c, 0, -97, 14, 2.6);
    c.fill();
  } else if (hat === 2) {
    smooth(
      c,
      o.back
        ? [
            [0, -103],
            [10, -96],
            [10, -84],
            [0, -76],
            [-10, -84],
            [-10, -96],
          ]
        : [
            [0, -103],
            [11, -94],
            [9, -80],
            [0, -96],
            [-9, -80],
            [-11, -94],
          ],
    );
    paint(c, lit(coat, 0.3), dark, 0.8);
  } else if (hat === 3) {
    dot(c, 0, -99, 11, dark, 6);
    for (const s of [-1, 1]) dot(c, s * 9, -92, 3.4, dark, 6);
  }
}
/** Очередь: люди вдоль ломаной, от дальних к ближним. */
export function queue(
  c: Ctx,
  r: Rng,
  a: Pt,
  b: Pt,
  n: number,
  s0: number,
  s1: number,
  coats: Pal,
  dark: string,
  skin: string,
  back = false,
): void {
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1),
      s = s0 + (s1 - s0) * t;
    c.save();
    c.translate(a[0] + (b[0] - a[0]) * t + r.float(-3, 3), a[1] + (b[1] - a[1]) * t);
    c.scale(s, s * r.float(0.92, 1.08));
    person(c, {
      coat: r.pick(coats),
      dark,
      skin,
      hat: r.int(0, 4),
      bag: r.int(0, 2),
      back: back || r.chance(0.2),
      thin: r.float(0.85, 1.25),
    });
    c.restore();
  }
}
/** Солнце/луна с сиянием. phase 0 — полная, иначе тень сбоку (-1..1). */
export function orb(c: Ctx, x: number, y: number, R: number, col: string, glow: string, k = 5, phase = 0, sky = '#0f1730'): void {
  c.save();
  c.globalCompositeOperation = 'lighter';
  dot(c, x, y, R * k, rad(c, x, y, R * 0.8, R * k, al(glow, 0.55), [0.25, al(glow, 0.22)], [1, al(glow, 0)]));
  c.restore();
  dot(c, x, y, R, rad(c, x - R * 0.3, y - R * 0.3, R * 0.1, R * 1.1, lit(col, 0.5), col));
  if (phase) {
    c.save();
    ell(c, x, y, R + 0.5);
    c.clip();
    dot(c, x + R * phase, y - R * 0.12, R * 1.02, sky);
    c.restore();
  }
}
/** Лунные моря — чтобы никто не принял её за солнце. */
export function maria(c: Ctx, x: number, y: number, R: number, col = 'rgba(120,120,110,.35)'): void {
  for (const [a, b, q] of [
    [-0.35, -0.3, 0.3],
    [0.2, -0.45, 0.18],
    [0.3, 0.15, 0.26],
    [-0.2, 0.4, 0.2],
    [-0.62, 0.12, 0.13],
  ] as const)
    dot(c, x + a * R, y + b * R, q * R, col, q * R * 0.8, a);
}
/** Орден: главное — количество. */
export function medal(c: Ctx, r: Rng, x: number, y: number, s: number): void {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  const rib = r.sample(['#a8231c', '#e0b64a', '#2f5d7d', '#3f6b45', '#efe6d0', '#5c3566'], 2),
    met = r.pick(['#dcb04a', '#dcb04a', '#c9ccd0', '#b87845']);
  c.fillStyle = rib[0]!;
  c.fillRect(-8, -22, 16, 14);
  c.fillStyle = rib[1]!;
  c.fillRect(-2.5, -22, 5, 14);
  const k = r.int(0, 4);
  if (k < 3) {
    const n = [5, 8, 12][k]!,
      q = [0.45, 0.7, 0.82][k]!;
    poly(
      c,
      Array.from({ length: n * 2 }, (_, i): Pt => [
        Math.sin((i / n) * Math.PI) * 13 * (i % 2 ? q : 1),
        4 - Math.cos((i / n) * Math.PI) * 13 * (i % 2 ? q : 1),
      ]),
    );
  } else ell(c, 0, 4, 11);
  paint(c, met, lit(met, -0.55), 1.4);
  dot(c, 0, 4, 5.6, r.pick(['#a8231c', '#2f5d7d', '#efe6d0']));
  paint(c, null, lit(met, -0.4), 0.8);
  text(c, r.pick(['№', '!', '§', '8', 'Б']), 0, 7.4, 'bold', 9, '#1c120a');
  dot(c, -5, -3, 1.8, 'rgba(255,255,255,.7)');
  c.restore();
}

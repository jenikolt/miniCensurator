// Инструменты художника: цвет, мазок, контуры, фактуры. Случай — только из переданного Rng.
import { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';

export const TAU = Math.PI * 2;
export type Pt = [x: number, y: number];
export type Pal = readonly string[];

// ─────────── цвет ───────────
type RGB = [number, number, number];
const seen = new Map<string, RGB>();
/** Разбирает #rgb, #rrggbb и собственные rgba(...) — цвет можно править несколько раз. */
export function rgb(hex: string): RGB {
  if (hex[0] !== '#') {
    const [a = 0, b = 0, c = 0] = hex
      .slice(hex.indexOf('(') + 1)
      .split(',')
      .map(Number);
    return [a, b, c];
  }
  let v = seen.get(hex);
  if (!v) {
    const n = parseInt(hex.length === 4 ? hex.slice(1).replace(/./g, '$&$&') : hex.slice(1), 16);
    seen.set(hex, (v = [n >> 16, (n >> 8) & 255, n & 255]));
  }
  return v;
}
const css = (v: RGB, a = 1) => `rgba(${v[0] | 0},${v[1] | 0},${v[2] | 0},${a})`;
/** Тот же цвет с прозрачностью. */
export const al = (hex: string, a: number) => css(rgb(hex), a);
/** Смесь двух цветов, t — доля второго. */
export function mix(a: string, b: string, t: number, alpha = 1): string {
  const [A, B] = [rgb(a), rgb(b)];
  return css([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t], alpha);
}
/** Светлее (k > 0) или темнее (k < 0). */
export const lit = (hex: string, k: number, alpha = 1) => (k > 0 ? mix(hex, '#fff6e0', k, alpha) : mix(hex, '#120c12', -k, alpha));
/** Живой цвет: чуть гуляет по светлоте. */
export const jit = (r: Rng, hex: string, k = 0.14, alpha = 1) => lit(hex, r.float(-k, k), alpha);
/** Цвет на многоцветной шкале, t 0..1. */
export function ramp(cols: Pal, t: number, alpha = 1): string {
  const x = Math.max(0, Math.min(0.9999, t)) * (cols.length - 1),
    i = Math.floor(x);
  return mix(cols[i]!, cols[i + 1]!, x - i, alpha);
}

// ─────────── формы ───────────
export function fill(c: Ctx, w: number, h: number, col: string | CanvasGradient | CanvasPattern): void {
  c.fillStyle = col;
  c.fillRect(0, 0, w, h);
}
type Stops = readonly (string | [number, string])[];
function stops(g: CanvasGradient, s: Stops): CanvasGradient {
  s.forEach((v, i) => (typeof v === 'string' ? g.addColorStop(i / Math.max(1, s.length - 1), v) : g.addColorStop(v[0], v[1])));
  return g;
}
export const lin = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...s: Stops) =>
  stops(c.createLinearGradient(x0, y0, x1, y1), s);
export const rad = (c: Ctx, x: number, y: number, r0: number, r1: number, ...s: Stops) =>
  stops(c.createRadialGradient(x, y, r0, x, y, r1), s);

export function poly(c: Ctx, pts: readonly Pt[], open = false): void {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  if (!open) c.closePath();
}
/** Плавный контур через середины отрезков; незамкнутый проходит концы точно. */
export function smooth(c: Ctx, p: readonly Pt[], open = false, begin = true): void {
  if (begin) c.beginPath();
  const n = p.length,
    m = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (open) {
    c.moveTo(p[0]![0], p[0]![1]);
    for (let i = 1; i < n - 1; i++) {
      const q = i === n - 2 ? p[n - 1]! : m(p[i]!, p[i + 1]!);
      c.quadraticCurveTo(p[i]![0], p[i]![1], q[0], q[1]);
    }
    if (n === 2) c.lineTo(p[1]![0], p[1]![1]);
    return;
  }
  const s = m(p[n - 1]!, p[0]!);
  c.moveTo(s[0], s[1]);
  for (let i = 0; i < n; i++) {
    const q = m(p[i]!, p[(i + 1) % n]!);
    c.quadraticCurveTo(p[i]![0], p[i]![1], q[0], q[1]);
  }
  c.closePath();
}
/** Закрасить (и обвести) текущий контур. */
export function paint(c: Ctx, col?: string | CanvasGradient | CanvasPattern | null, line?: string | CanvasGradient | null, lw = 2): void {
  if (col) {
    c.fillStyle = col;
    c.fill();
  }
  if (line) {
    c.strokeStyle = line;
    c.lineWidth = lw;
    c.stroke();
  }
}
export function ell(c: Ctx, x: number, y: number, rx: number, ry = rx, rot = 0): void {
  c.beginPath();
  c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU);
}
export function dot(c: Ctx, x: number, y: number, rx: number, col: string | CanvasGradient, ry = rx, rot = 0): void {
  ell(c, x, y, rx, ry, rot);
  c.fillStyle = col;
  c.fill();
}
export function line(c: Ctx, pts: readonly Pt[], col: string | CanvasGradient, lw: number, curve = false): void {
  curve ? smooth(c, pts, true) : poly(c, pts, true);
  c.strokeStyle = col;
  c.lineWidth = lw;
  c.stroke();
}
/** Лента переменной толщины: лапа, хвост, ветка. */
export function limb(c: Ctx, pts: readonly Pt[], ws: readonly number[], col?: string | CanvasGradient, begin = true): void {
  const L: Pt[] = [],
    R: Pt[] = [],
    n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)]!,
      b = pts[Math.min(n - 1, i + 1)]!,
      d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
      nx = (-(b[1] - a[1]) / d) * ws[i]! * 0.5,
      ny = ((b[0] - a[0]) / d) * ws[i]! * 0.5;
    L.push([pts[i]![0] + nx, pts[i]![1] + ny]);
    R.unshift([pts[i]![0] - nx, pts[i]![1] - ny]);
  }
  if (begin) c.beginPath();
  for (const side of [L, R]) {
    if (side === L) c.moveTo(side[0]![0], side[0]![1]);
    else c.lineTo(side[0]![0], side[0]![1]);
    for (let i = 1; i < n - 1; i++) {
      const p = side[i]!,
        q = side[i + 1]!;
      i === n - 2 ? c.quadraticCurveTo(p[0], p[1], q[0], q[1]) : c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    if (n === 2) c.lineTo(side[1]![0], side[1]![1]);
  }
  c.closePath();
  if (col) {
    c.fillStyle = col;
    c.fill();
  }
}
/** Рисовать в своих координатах. sx < 0 — зеркально. */
export function at(c: Ctx, x: number, y: number, s: number, rot: number, fn: () => void, flip = false): void {
  c.save();
  c.translate(x, y);
  if (rot) c.rotate(rot);
  c.scale(flip ? -s : s, s);
  fn();
  c.restore();
}
/** Неровная клякса. */
export function blob(r: Rng, x: number, y: number, rx: number, ry = rx, k = 0.15, n = 10): Pt[] {
  const a0 = r.float(0, TAU);
  return Array.from({ length: n }, (_, i): Pt => {
    const a = a0 + (i / n) * TAU,
      q = r.float(1 - k, 1 + k);
    return [x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q];
  });
}
/** Дрожащая рука: точки вдоль отрезков с шагом и отклонением. */
export function shaky(r: Rng, pts: readonly Pt[], k: number, step = 40): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i]!, pts[i + 1]!],
      n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let j = 0; j < n; j++)
      out.push([a[0] + ((b[0] - a[0]) * j) / n + r.float(-k, k), a[1] + ((b[1] - a[1]) * j) / n + r.float(-k, k)]);
  }
  const e = pts.at(-1)!;
  out.push([e[0] + r.float(-k, k), e[1] + r.float(-k, k)]);
  return out;
}
export const ring = (x: number, y: number, rx: number, ry = rx, n = 18, a0 = 0): Pt[] =>
  Array.from({ length: n + 1 }, (_, i): Pt => [x + Math.cos(a0 + (i / n) * TAU) * rx, y + Math.sin(a0 + (i / n) * TAU) * ry]);

/** Гладкий шум 0..1. */
export function noise(r: Rng): (x: number, y?: number) => number {
  const g = Float32Array.from({ length: 4096 }, () => r.next()),
    v = (x: number, y: number) => g[((x & 63) << 6) | (y & 63)]!,
    s = (t: number) => t * t * (3 - 2 * t);
  return (x, y = 0) => {
    const X = Math.floor(x),
      Y = Math.floor(y),
      u = s(x - X),
      k = s(y - Y);
    return (v(X, Y) * (1 - u) + v(X + 1, Y) * u) * (1 - k) + (v(X, Y + 1) * (1 - u) + v(X + 1, Y + 1) * u) * k;
  };
}

// ─────────── мазки ───────────
/** Мазок щетиной: тело, светлый гребень и тёмная борозда. */
export function dab(c: Ctx, r: Rng, x: number, y: number, a: number, len: number, wd: number, col: string, body = 0.9): void {
  const dx = Math.cos(a) * len * 0.5,
    dy = Math.sin(a) * len * 0.5,
    b = r.float(-0.16, 0.16) * len,
    [nx, ny] = [-Math.sin(a), Math.cos(a)];
  c.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const o = i === 0 ? 0 : (i === 1 ? -0.3 : 0.32) * wd;
    c.strokeStyle = i === 0 ? jit(r, col, 0.12, body) : i === 1 ? lit(col, 0.28, 0.42 * body) : lit(col, -0.3, 0.32 * body);
    c.lineWidth = i ? wd * 0.16 : wd;
    c.beginPath();
    c.moveTo(x - dx + nx * o, y - dy + ny * o);
    c.quadraticCurveTo(x + nx * (b + o), y + ny * (b + o), x + dx + nx * o, y + dy + ny * o);
    c.stroke();
  }
}
/** Поле мазков: цвет и направление — функции места. */
export function dabs(
  c: Ctx,
  r: Rng,
  box: readonly [x: number, y: number, w: number, h: number],
  n: number,
  len: number,
  wd: number,
  col: (x: number, y: number) => string,
  ang: (x: number, y: number) => number,
  body?: number,
): void {
  for (let i = 0; i < n; i++) {
    const x = box[0] + r.next() * box[2],
      y = box[1] + r.next() * box[3];
    dab(c, r, x, y, ang(x, y) + r.float(-0.14, 0.14), len * r.float(0.6, 1.3), wd * r.float(0.6, 1.25), col(x, y), body);
  }
}

// ─────────── фактуры: плитки рисуются один раз от постоянного зерна ───────────
const tiles = new Map<string, HTMLCanvasElement>();
export function canvas(w: number, h: number, read = false): [HTMLCanvasElement, Ctx] {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  return [el, el.getContext('2d', read ? { willReadFrequently: true } : undefined)!];
}
const wrapped = (size: number, x: number, y: number, m: number, fn: (x: number, y: number) => void) => {
  for (const X of x < m ? [x, x + size] : x > size - m ? [x, x - size] : [x])
    for (const Y of y < m ? [y, y + size] : y > size - m ? [y, y - size] : [y]) fn(X, Y);
};
const makers = {
  /** Зерно: светлые и тёмные точки. */
  grain(c: Ctx, r: Rng) {
    const im = c.createImageData(256, 256);
    for (let i = 0; i < im.data.length; i += 4) {
      const v = r.next();
      im.data[i] = im.data[i + 1] = im.data[i + 2] = v < 0.5 ? 0 : 255;
      im.data[i + 3] = Math.abs(v - 0.5) ** 2 * 4 * 90;
    }
    c.putImageData(im, 0, 0);
  },
  /** Щетина на сером: класть режимом overlay. */
  bristle(c: Ctx, r: Rng) {
    fill(c, 512, 512, '#808080');
    c.lineCap = 'round';
    for (let i = 0; i < 300; i++) {
      const X = r.float(0, 512),
        Y = r.float(0, 512),
        L = r.float(60, 170),
        W = r.float(12, 30),
        a = r.float(-0.35, 0.35),
        up = r.chance(0.5) ? 1 : -1;
      for (let j = 0; j < 7; j++) {
        const o = (j / 6 - 0.5) * W,
          k = (j / 6 - 0.5) * 2 * up;
        c.strokeStyle = k > 0 ? `rgba(255,255,255,${k * 0.2 + r.float(0, 0.06)})` : `rgba(0,0,0,${-k * 0.2 + r.float(0, 0.06)})`;
        c.lineWidth = W / 7 + 0.4;
        wrapped(512, X, Y, 90, (x, y) => {
          c.beginPath();
          c.moveTo(x - (Math.cos(a) * L) / 2, y - (Math.sin(a) * L) / 2 + o);
          c.quadraticCurveTo(x, y + o + 5, x + (Math.cos(a) * L) / 2 + r.float(-9, 9), y + (Math.sin(a) * L) / 2 + o);
          c.stroke();
        });
      }
    }
  },
  /** Кракелюр: сетка волосных трещин. */
  cracks(c: Ctx, r: Rng) {
    const n = 13,
      s = 512 / n,
      g = Array.from({ length: n * n }, (): Pt => [r.float(0.05, 0.95) * s, r.float(0.05, 0.95) * s]),
      node = (x: number, y: number): Pt => {
        const q = g[((y + n) % n) * n + ((x + n) % n)]!;
        return [x * s + q[0], y * s + q[1]];
      };
    for (let y = -1; y <= n; y++)
      for (let x = -1; x <= n; x++)
        for (const [dx, dy] of [
          [1, 0],
          [0, 1],
        ] as const) {
          const k = Math.imul(((x + n) % n) * 71 + ((y + n) % n) * 1313 + dx * 5077, 2654435761) >>> 0; // у швов одинаково
          if ((k >>> 12) % 100 < 9) continue;
          const [a, b] = [node(x, y), node(x + dx, y + dy)],
            q = ((k >>> 8) % 100) / 100 - 0.5,
            m: Pt = [(a[0] + b[0]) / 2 + q * 16 * (dy + 0.3), (a[1] + b[1]) / 2 + q * 16 * (dx + 0.3)];
          line(
            c,
            [
              [a[0] + 1, a[1] + 1],
              [m[0] + 1, m[1] + 1],
              [b[0] + 1, b[1] + 1],
            ],
            'rgba(255,245,215,.3)',
            0.7,
          );
          line(c, [a, m, b], `rgba(38,22,10,${0.3 + ((k >>> 4) % 40) / 100})`, 0.5 + ((k >>> 6) % 5) / 8);
        }
  },
  /** Волокна старой бумаги. */
  fibre(c: Ctx, r: Rng) {
    for (let i = 0; i < 900; i++) {
      const L = r.float(4, 26),
        a = r.float(0, TAU),
        b = r.float(-6, 6);
      c.strokeStyle = r.chance(0.55) ? `rgba(92,62,24,${r.float(0.05, 0.24)})` : `rgba(255,252,236,${r.float(0.1, 0.4)})`;
      c.lineWidth = r.float(0.5, 1.5);
      wrapped(512, r.float(0, 512), r.float(0, 512), 28, (x, y) => {
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x + (Math.cos(a) * L) / 2 + b, y + (Math.sin(a) * L) / 2 - b, x + Math.cos(a) * L, y + Math.sin(a) * L);
        c.stroke();
      });
    }
  },
  /** Проплешины восковой мелка: бумага просвечивает. */
  wax(c: Ctx, r: Rng) {
    for (let i = 0; i < 5200; i++) {
      c.fillStyle = `rgba(247,242,227,${r.float(0.25, 0.85)})`;
      wrapped(512, r.float(0, 512), r.float(0, 512), 5, (x, y) => c.fillRect(x, y, r.float(1, 4.4), r.float(0.8, 2.6)));
    }
  },
  /** Крупные разводы: сырость, камень, лессировка. Серый, класть overlay. */
  cloud(c: Ctx, r: Rng) {
    fill(c, 512, 512, '#808080');
    for (let i = 0; i < 90; i++) {
      const R = r.float(30, 130),
        v = r.chance(0.5) ? '255,255,255' : '0,0,0',
        a = r.float(0.04, 0.16);
      wrapped(512, r.float(0, 512), r.float(0, 512), 130, (x, y) => {
        c.fillStyle = rad(c, x, y, 0, R, `rgba(${v},${a})`, `rgba(${v},${a * 0.6})`, `rgba(${v},0)`);
        c.fillRect(x - R, y - R, R * 2, R * 2);
      });
    }
  },
  /** Волокна доски: просветы непрокраса в оттиске. */
  wood(c: Ctx, r: Rng) {
    for (let i = 0; i < 260; i++) {
      const y = r.float(0, 512),
        x = r.float(0, 512),
        L = r.float(60, 300);
      c.strokeStyle = `rgba(243,232,205,${r.float(0.08, 0.42)})`;
      c.lineWidth = r.float(0.4, 1.7);
      for (const X of [x, x - 512]) {
        c.beginPath();
        c.moveTo(X, y);
        c.bezierCurveTo(X + L * 0.3, y + 3, X + L * 0.7, y - 3, X + L, y);
        c.stroke();
      }
    }
  },
};
export type Tex = keyof typeof makers;
/** Наложить фактуру на весь лист. */
export function tex(
  c: Ctx,
  w: number,
  h: number,
  name: Tex,
  alpha = 1,
  op: GlobalCompositeOperation = 'source-over',
  scale = 1,
  rot = 0,
): void {
  let t = tiles.get(name);
  if (!t) {
    const size = name === 'grain' ? 256 : 512,
      [el, x] = canvas(size, size);
    makers[name](x, new Rng(20_07 + name.length * 31));
    tiles.set(name, (t = el));
  }
  const p = c.createPattern(t, 'repeat')!;
  p.setTransform(new DOMMatrix().rotate(rot).scale(scale));
  c.save();
  c.globalAlpha = alpha;
  c.globalCompositeOperation = op;
  fill(c, w, h, p);
  c.restore();
}
/** Масло: рельеф мазка, тёплый лак, трещины по желанию. */
export function oil(
  c: Ctx,
  w: number,
  h: number,
  r: Rng,
  o: { cracks?: number; brush?: number; dark?: number; scale?: number } = {},
): void {
  tex(c, w, h, 'bristle', o.brush ?? 0.5, 'overlay', o.scale ?? r.float(0.85, 1.25), r.float(-28, 28));
  tex(c, w, h, 'cloud', 0.45, 'overlay', 1.6);
  if (o.cracks) tex(c, w, h, 'cracks', o.cracks, 'source-over', r.float(0.75, 1.1), r.float(0, 90));
  vignette(c, w, h, o.dark ?? 0.28);
}
export function vignette(c: Ctx, w: number, h: number, a: number, col = '40,20,5'): void {
  fill(c, w, h, rad(c, w / 2, h / 2, h * 0.32, h * 0.72, `rgba(${col},0)`, `rgba(${col},${a})`));
}
/** Бумага: тон, волокна, бурые пятна времени. */
export function sheet(c: Ctx, w: number, h: number, r: Rng, col = '#efe4c8', age = 0.5): void {
  fill(c, w, h, col);
  tex(c, w, h, 'cloud', 0.35 * age + 0.1, 'overlay', 1.7);
  tex(c, w, h, 'fibre', 0.4 + age * 0.4);
  for (let i = 0, n = Math.round(age * 22); i < n; i++) {
    const [x, y, R] = [r.float(0, w), r.float(0, h), r.float(2, 13)];
    dot(c, x, y, R, rad(c, x, y, 0, R, `rgba(140,86,30,${r.float(0.06, 0.24)})`, 'rgba(140,86,30,0)'));
  }
  vignette(c, w, h, 0.12 + age * 0.22, '110,66,18');
}
/** Эскиз в малом размере и его цвета: для мозаики, точек, вышивки. */
export function sampled(
  cols: number,
  rows: number,
  w: number,
  h: number,
  draw: (c: Ctx) => void,
): [px: (x: number, y: number) => RGB, img: HTMLCanvasElement] {
  const [img, c] = canvas(cols, rows, true);
  c.scale(cols / w, rows / h);
  draw(c);
  const d = c.getImageData(0, 0, cols, rows).data;
  return [
    (x, y) => {
      const i = (Math.max(0, Math.min(rows - 1, y | 0)) * cols + Math.max(0, Math.min(cols - 1, x | 0))) * 4;
      return [d[i]!, d[i + 1]!, d[i + 2]!];
    },
    img,
  ];
}
export const toCss = css;
export const toHex = (v: RGB) =>
  '#' +
  v
    .map(k =>
      Math.max(0, Math.min(255, k | 0))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');

// ─────────── надписи ───────────
export type Face = 'osw' | 'mono' | 'serif' | 'bold' | 'hand';
export const font = (f: Face, size: number) =>
  `${f === 'osw' ? 600 : f === 'bold' ? 700 : 400} ${size}px ${{ osw: 'Oswald', mono: '"PT Mono"', serif: '"Old Standard TT"', bold: '"Old Standard TT"', hand: '"Marck Script"' }[f]}`;
/** Строка, ужатая под ширину. Возвращает взятый кегль. */
export function text(
  c: Ctx,
  s: string,
  x: number,
  y: number,
  f: Face,
  size: number,
  col: string | CanvasGradient,
  max = 1e4,
  align: CanvasTextAlign = 'center',
): number {
  c.font = font(f, size);
  const k = Math.min(1, max / c.measureText(s).width);
  if (k < 1) c.font = font(f, (size *= k));
  c.textAlign = align;
  c.fillStyle = col;
  c.fillText(s, x, y);
  return size;
}

// ─────────── выбор сюжета под метку ───────────
/** Сюжет из набора: если метка затребована — только из тех, кто умеет её показать. */
export function variant<K extends string>(r: Rng, want: Tag | undefined, map: Record<K, readonly Tag[]>): K {
  const keys = Object.keys(map) as K[],
    fit = want ? keys.filter(k => map[k].includes(want)) : keys;
  return r.pick(fit.length ? fit : keys);
}
/** Деталь появится: затребована или выпала. */
export const roll = (r: Rng, want: Tag | undefined, tag: Tag, p: number) => r.chance(p) || want === tag;
export const doc = (
  r: Rng,
  titles: readonly string[],
  medium: string | readonly string[],
  tags: Iterable<Tag | false | undefined>,
): ArtDoc => ({
  title: r.pick(titles),
  medium: typeof medium === 'string' ? medium : r.pick(medium),
  tags: [...new Set([...tags].filter((t): t is Tag => !!t))],
});

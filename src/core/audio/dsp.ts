// Синтез на чистом JS: шум через управляемый фильтр, затухающие моды, тоны, зёрна. Без Web Audio, поэтому проверяется и в node.
import { Rng } from '../rng.ts';

export type Samples = Float32Array<ArrayBuffer>;
/** Заготовка звука. wrap — петля: хвосты переходят через конец в начало. */
export interface Take {
  d: Samples;
  r: Rng;
  sr: number;
  wrap: boolean;
}
/** Мода: частота Гц, время спада на 60 дБ, сила. */
export type Mode = [f: number, t60: number, a: number];
const TAU = Math.PI * 2;

export const take = (sec: number, seed: number, sr = 44100, wrap = false): Take => ({
  d: new Float32Array(Math.round(sec * sr)),
  r: new Rng(seed),
  sr,
  wrap,
});
/** v ± доля k. */
export const jit = (r: Rng, v: number, k: number) => v * (1 + r.float(-k, k));

export interface Hiss {
  at?: number;
  /** Длина целиком; без неё — шесть постоянных спада. */
  dur?: number;
  a?: number;
  /** Постоянная спада, с; без неё звук держится до конца dur. */
  d?: number;
  rel?: number;
  /** Среднеквадратичная сила, от полосы почти не зависит. */
  g: number;
  t?: 'bp' | 'lp' | 'hp';
  f: number;
  /** Частота в конце. */
  to?: number;
  q?: number;
  mod?: (t: number) => number;
}
/** Шум через фильтр переменного состояния: частота может плыть. */
export function hiss(s: Take, o: Hiss): void {
  const { d, r, sr, wrap } = s,
    dur = o.dur ?? (o.a ?? 0.001) + (o.d ?? 0.1) * 6,
    n = Math.round(dur * sr),
    i0 = Math.round((o.at ?? 0) * sr),
    type = o.t ?? 'bp',
    k = 1 / (o.q ?? 0.7),
    top = sr * 0.42,
    fm = Math.min(top, Math.sqrt(o.f * (o.to ?? o.f))),
    ny = sr / 2,
    band = type === 'bp' ? Math.min(0.9, (1.57 * fm * k) / ny) : type === 'lp' ? Math.min(1, (1.2 * fm) / ny) : Math.max(0.1, 1 - fm / ny),
    g = o.g / (0.577 * Math.sqrt(band)),
    na = Math.max(1, (o.a ?? 0.001) * sr),
    nr = Math.max(1, (o.rel ?? Math.min(0.02, dur * 0.3)) * sr),
    fall = o.d ? Math.exp(-1 / (o.d * sr)) : 1,
    step = o.to ? Math.log(o.to / o.f) / n : 0;
  let e = 1,
    m = 1,
    s1 = 0,
    s2 = 0,
    a1 = 0,
    a2 = 0,
    a3 = 0;
  for (let i = 0; i < n; i++) {
    if ((i & 15) === 0) {
      if (i === 0 || step) {
        const w = Math.tan((Math.PI * Math.min(top, o.f * Math.exp(step * i))) / sr);
        a1 = 1 / (1 + w * (w + k));
        a2 = w * a1;
        a3 = w * a2;
      }
      if (o.mod) m = o.mod(i / sr);
    }
    let j = i0 + i;
    if (j >= d.length) {
      if (!wrap) break;
      j %= d.length;
    }
    const x = r.next() * 2 - 1,
      v3 = x - s2,
      v1 = a1 * s1 + a2 * v3,
      v2 = s2 + a2 * s1 + a3 * v3;
    s1 = 2 * v1 - s1;
    s2 = 2 * v2 - s2;
    const y = type === 'bp' ? v1 * k : type === 'lp' ? v2 : x - k * v1 - v2;
    d[j]! += y * g * e * m * (i < na ? i / na : 1) * (n - i < nr ? (n - i) / nr : 1);
    e *= fall;
  }
}
/** Ровный шум на всю петлю: фильтр прогрет концом круга, стыка нет. */
export function bed(s: Take, o: { g: number; t?: 'bp' | 'lp'; f: number; q?: number; mod?: (t: number) => number }): void {
  const { d, r, sr } = s,
    n = d.length,
    x = new Float32Array(n),
    k = 1 / (o.q ?? 0.7),
    w = Math.tan((Math.PI * o.f) / sr),
    band = Math.min(0.9, ((o.t === 'lp' ? 1.2 : 1.57 * k) * o.f) / (sr / 2)),
    g = o.g / (0.577 * Math.sqrt(band)),
    a1 = 1 / (1 + w * (w + k)),
    a2 = w * a1,
    a3 = w * a2;
  for (let i = 0; i < n; i++) x[i] = r.next() * 2 - 1;
  let s1 = 0,
    s2 = 0,
    m = 1;
  for (let i = -Math.min(n, 8000); i < n; i++) {
    const v3 = x[i < 0 ? i + n : i]! - s2,
      v1 = a1 * s1 + a2 * v3,
      v2 = s2 + a2 * s1 + a3 * v3;
    s1 = 2 * v1 - s1;
    s2 = 2 * v2 - s2;
    if (i < 0) continue;
    if (o.mod && (i & 15) === 0) m = o.mod(i / sr);
    d[i]! += (o.t === 'lp' ? v2 : v1 * k) * g * m;
  }
}
/** Плавная случайная кривая −1…1, hz узлов в секунду, периодична на длине sec. */
export function wob(r: Rng, hz: number, sec: number): (t: number) => number {
  const n = Math.max(2, Math.round(hz * sec)),
    v = Array.from({ length: n }, () => r.float(-1, 1));
  return t => {
    const p = ((t / sec) * n) % n,
      i = p | 0,
      k = p - i,
      c = k * k * (3 - 2 * k);
    return v[i]! * (1 - c) + v[(i + 1) % n]! * c;
  };
}
/** Удар по телу с набором мод. ms — время контакта: мягкая колотушка не возбуждает верх. */
export function modes(s: Take, list: readonly Mode[], g: number, at = 0, ms = 0.05): void {
  const { d, sr } = s,
    i0 = Math.round(at * sr);
  for (const [f, t60, a] of list) {
    const amp = a * g * Math.exp(-((f * ms * 0.0016) ** 2));
    if (f > sr * 0.42 || f < 15 || Math.abs(amp) < 1e-5) continue;
    const w = (TAU * f) / sr,
      q = Math.exp(-6.9 / (t60 * sr)),
      c = 2 * q * Math.cos(w),
      qq = q * q,
      end = Math.min(d.length, i0 + Math.round(t60 * 1.25 * sr));
    let y1 = 0,
      y0 = amp * Math.sin(w) * q;
    for (let j = i0; j < end; j++) {
      d[j]! += y1;
      const y = c * y0 - qq * y1;
      y1 = y0;
      y0 = y;
    }
  }
}
/** Моды деревянного ящика или доски: негармоничный глуховатый ряд с разбросом. */
export const wood = (r: Rng, f0: number, t60: number, tilt = 0.8): Mode[] =>
  [1, 1.58, 2.24, 2.92, 3.95, 5.3].map((k, i) => [jit(r, f0 * k, 0.035), t60 / (1 + i * 0.75), k ** -tilt]);
/** Моды свободного стержня: язычок шкатулки, прут, железка. */
export const bar = (f0: number, t60: number, tilt = 0.6): Mode[] =>
  [1, 2.756, 5.404, 8.933].map((k, i) => [f0 * k, t60 / (1 + i * 1.1), k ** -tilt]);

export interface Tone {
  at?: number;
  dur: number;
  g: number;
  f: number | [number, number] | ((t: number) => number);
  /** Силы гармоник, с первой. */
  h?: readonly number[];
  /** Второй, яркий набор: доля идёт за bright(t) 0…1. */
  h2?: readonly number[];
  bright?: (t: number) => number;
  a?: number;
  d?: number;
  rel?: number;
  mod?: (t: number) => number;
}
const TN = 2048,
  tables = new Map<string, Float32Array>();
/** Один период с заданными гармониками. */
function wave(h: readonly number[]): Float32Array {
  const key = h.join();
  let t = tables.get(key);
  if (!t) {
    t = new Float32Array(TN + 1);
    for (let i = 0; i <= TN; i++) for (let q = 0; q < h.length; q++) t[i]! += h[q]! * Math.sin((i / TN) * TAU * (q + 1));
    tables.set(key, t);
  }
  return t;
}
/** Тон с гармониками; тембр может светлеть по ходу ноты. */
export function tone(s: Take, o: Tone): void {
  const { d, sr } = s,
    n = Math.round(o.dur * sr),
    i0 = Math.round((o.at ?? 0) * sr),
    h = wave(o.h ?? [1]),
    h2 = o.h2 && wave(o.h2),
    na = Math.max(1, (o.a ?? 0.005) * sr),
    nr = Math.max(1, (o.rel ?? Math.min(0.03, o.dur * 0.3)) * sr),
    fall = o.d ? Math.exp(-1 / (o.d * sr)) : 1,
    f = o.f,
    at = typeof f === 'number' ? () => f : typeof f === 'function' ? f : (t: number) => f[0] * (f[1] / f[0]) ** (t / o.dur);
  let ph = 0,
    e = 1,
    m = 1,
    w = 0,
    b = 0;
  for (let i = 0; i < n && i0 + i < d.length; i++) {
    if ((i & 15) === 0) {
      const t = i / sr;
      w = (TN * at(t)) / sr;
      if (o.mod) m = o.mod(t);
      if (o.bright) b = o.bright(t);
    }
    ph += w;
    if (ph >= TN) ph -= TN;
    const q = ph | 0,
      k = ph - q;
    let y = h[q]! + (h[q + 1]! - h[q]!) * k;
    if (h2) y += (h2[q]! + (h2[q + 1]! - h2[q]!) * k - y) * b;
    const up = i < na ? 0.5 - 0.5 * Math.cos((Math.PI * i) / na) : 1,
      dn = n - i < nr ? 0.5 - 0.5 * Math.cos((Math.PI * (n - i)) / nr) : 1;
    d[i0 + i]! += y * o.g * e * m * up * dn;
    e *= fall;
  }
}
/** Россыпь щелчков-зёрен: треск, хруст, капли. rate — штук в секунду, shape — плотность 0…1 во времени. */
export function crackle(
  s: Take,
  o: {
    at?: number;
    dur: number;
    rate: number;
    g: number;
    f: [number, number];
    len?: [number, number];
    q?: number;
    pow?: number;
    shape?: (k: number) => number;
  },
): void {
  const { r } = s,
    [l0, l1] = o.len ?? [0.0006, 0.003];
  for (let i = Math.round(o.rate * o.dur); i > 0; i--) {
    const k = r.next();
    if (o.shape && r.next() > o.shape(k)) continue;
    hiss(s, {
      at: (o.at ?? 0) + k * o.dur,
      a: 0.0002,
      d: r.float(l0, l1),
      g: o.g * (0.08 + r.next() ** (o.pow ?? 3)),
      f: o.f[0] * (o.f[1] / o.f[0]) ** r.next(),
      q: o.q ?? 1.2,
    });
  }
}
/** Громкость на слух, дБ: срез низа, подъём верха, самое громкое окно 60 мс (для петли — среднее). */
export function loud(d: Float32Array, sr: number, whole = false): number {
  const h = Math.exp((-TAU * 130) / sr),
    l = 1 - Math.exp((-TAU * 1800) / sr),
    win = whole ? d.length : Math.min(d.length, Math.round(sr * 0.06));
  let lo = 0,
    px = 0,
    hp = 0,
    e = 0,
    best = 0;
  for (let i = 0; i < d.length; i++) {
    hp = h * (hp + d[i]! - px);
    px = d[i]!;
    lo += (hp - lo) * l;
    const y = hp + 0.55 * (hp - lo);
    e += y * y;
    if ((i + 1) % win === 0 || i === d.length - 1) {
      best = Math.max(best, e / win);
      e = 0;
    }
  }
  return 10 * Math.log10(best + 1e-12);
}
/** Чистовая обработка: постоянная составляющая долой, громкость к lv дБ, мягкий потолок 0.9, края в ноль. */
export function finish(s: Take, lv: number): Samples {
  const { d, sr, wrap } = s,
    n = d.length;
  if (wrap) {
    let mean = 0;
    for (const v of d) mean += v / n;
    for (let i = 0; i < n; i++) d[i]! -= mean;
  } else {
    const k = Math.exp((-TAU * 28) / sr);
    let px = 0,
      y = 0;
    for (let i = 0; i < n; i++) {
      y = k * (y + d[i]! - px);
      px = d[i]!;
      d[i] = y;
    }
  }
  const g = 10 ** ((lv - loud(d, sr, wrap)) / 20),
    a = Math.round(sr * 0.0006),
    b = Math.min(n, Math.round(sr * 0.02));
  for (let i = 0; i < n; i++) {
    let v = d[i]! * g;
    const m = Math.abs(v);
    if (m > 0.6) v = Math.sign(v) * (0.6 + 0.3 * Math.tanh((m - 0.6) / 0.3));
    if (!wrap) v *= Math.min(1, i / a, (n - 1 - i) / b);
    d[i] = v;
  }
  return d;
}

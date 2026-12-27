// Музыка: маленький казённый оркестр. Все мелодии сочинены здесь, чужих цитат нет.
import { bar, crackle, hiss, jit, modes, take, tone, wood } from './dsp.ts';
import type { Take } from './dsp.ts';

export type Mood = 'dry' | 'warm' | 'sly';
const SR = 32000,
  hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);
const BRASS_SOFT = [1, 0.62, 0.36, 0.16, 0.07],
  BRASS_LOUD = [0.62, 0.8, 0.9, 0.74, 0.6, 0.45, 0.33, 0.24, 0.17, 0.11, 0.07],
  MUTED = [0.32, 0.3, 0.42, 0.75, 0.95, 0.9, 0.6, 0.42, 0.32, 0.2, 0.12],
  REED = [0.5, 0.75, 1, 0.8, 0.42, 0.3, 0.22, 0.16, 0.1],
  STRING = [1, 0.5, 0.34, 0.22, 0.15, 0.1, 0.06],
  PLUCK = [1, 0.6, 0.4, 0.3, 0.2, 0.12];

/** Труба; sag — на сколько полутонов съезжает конец. */
function trumpet(s: Take, at: number, midi: number, dur: number, g: number, o: { sag?: number; muted?: boolean } = {}): void {
  const f = hz(midi) * jit(s.r, 1, 0.002),
    sag = o.sag ?? 0;
  tone(s, {
    at,
    dur,
    g: g * 0.22,
    f: t => {
      const k = t / dur,
        vib = 0.006 * Math.min(1, t / 0.35) * Math.sin(t * 34);
      return f * (1 - 0.03 * Math.exp(-t * 60) + vib) * 2 ** ((sag * Math.max(0, (k - 0.45) / 0.55) ** 1.6) / 12);
    },
    h: BRASS_SOFT,
    h2: o.muted ? MUTED : BRASS_LOUD,
    // сурдина-«квакушка» открывается и закрывается
    bright: o.muted ? t => 0.5 + 0.5 * Math.sin((Math.PI * t) / dur) : t => Math.min(1, t / 0.035) * (0.45 + 0.55 * Math.exp(-t * 5)),
    a: 0.014,
    rel: Math.min(0.07, dur * 0.35),
  });
  hiss(s, { at, g: g * 0.02, f: 1900, a: 0.004, d: 0.008 });
}
/** Туба или фагот: коротко и с достоинством. */
const low = (s: Take, at: number, midi: number, dur: number, g: number, h = BRASS_SOFT) =>
  tone(s, { at, dur, g: g * 0.3, f: hz(midi), h, a: 0.018, rel: Math.min(0.08, dur * 0.4), mod: t => 0.7 + 0.3 * Math.exp(-t * 9) });
function pizz(s: Take, at: number, midi: number, g: number, d = 0.13): void {
  tone(s, {
    at,
    dur: d * 5,
    g: g * 0.36,
    f: hz(midi) * jit(s.r, 1, 0.002),
    h: [1, 0.22, 0.06],
    h2: PLUCK,
    bright: t => Math.exp(-t * 28),
    a: 0.002,
    d,
  });
  modes(s, wood(s.r, 260, 0.05), g * 0.05, at, 0.4);
}
/** Язычок музыкальной шкатулки. */
function box(s: Take, at: number, midi: number, g: number, t60 = 1.1): void {
  modes(s, bar(hz(midi) * jit(s.r, 1, 0.0015), t60, 1.35), g * 0.2, at, 0.05);
  hiss(s, { at, g: g * 0.007, f: 5200, d: 0.002 });
}
/** Оркестровая тарелочка: дзынь, у которой нет сил на большее. */
function cymbal(s: Take, at: number, g: number, d = 0.22): void {
  hiss(s, { at, g: g * 0.17, f: 6200, d, q: 0.5, a: 0.001 });
  hiss(s, { at, g: g * 0.07, t: 'hp', f: 8500, d: d * 0.5 });
  modes(s, [[2310, 0.5, 0.4], [3170, 0.45, 0.35], [4420, 0.4, 0.3], [5870, 0.3, 0.25], [7130, 0.25, 0.2]], g * 0.06, at); // prettier-ignore
}
function snare(s: Take, at: number, g: number): void {
  hiss(s, { at, g: g * 0.15, f: 2900, d: 0.028, q: 0.5 });
  tone(s, { at, dur: 0.1, g: g * 0.22, f: [230, 170], a: 0.001, d: 0.022 });
}
const pad = (s: Take, at: number, notes: number[], dur: number, g: number) => {
  for (const m of notes)
    for (const c of [-0.07, 0.06])
      tone(s, {
        at,
        dur,
        g: (g * 0.1) / Math.sqrt(notes.length),
        f: t => hz(m + c) * (1 + 0.003 * Math.sin(t * 31 + m)),
        h: STRING,
        a: 0.35,
        rel: 0.6,
      });
};

/** Указание вскрыто: фанфара берёт последнюю ноту и не удерживает. */
export function order(seed: number): Take {
  const s = take(3.1, seed, SR),
    line: [t: number, m: number, d: number][] = [[0, 72, 0.1], [0.14, 72, 0.1], [0.28, 72, 0.2], [0.52, 77, 0.3], [0.88, 76, 0.11], [1.02, 77, 0.11], [1.18, 79, 0.95]]; // prettier-ignore
  for (const [t, m, d] of line) {
    const last = d > 0.9;
    trumpet(s, 0.02 + t, m, d, 1, { sag: last ? -1.7 : 0 });
    // вторая труба держится терции, но живёт своей жизнью
    trumpet(s, 0.035 + t, m === 79 ? 76 : m - 5, last ? 0.8 : d, 0.55, { sag: last ? -0.5 : 0 });
  }
  for (let i = 0; i < 7; i++) snare(s, 0.96 + i * 0.034, 0.25 + i * 0.07);
  low(s, 0.53, 41, 0.28, 1);
  low(s, 1.19, 36, 0.5, 1);
  low(s, 2.18, 41, 0.12, 0.8);
  cymbal(s, 2.36 + s.r.float(0, 0.05), 0.8);
  return s;
}
const DUST = [
  [88, 83, 80, 78, 90],
  [85, 90, 87, 83, 92],
  [92, 88, 82, 85, 80],
];
/** Историческая справка: пылинка в луче и пять язычков старой шкатулки. */
export function archive(seed: number): Take {
  const s = take(1.75, seed, SR),
    { r } = s;
  let at = 0.06;
  DUST[seed % DUST.length]!.forEach((m, i) => {
    box(s, at, m, 0.8 - i * 0.09, 0.9);
    if (i === 3) box(s, at + 0.02, m - 19, 0.4, 1);
    at += 0.15 + i * 0.034 + r.float(0, 0.018); // завод кончается
  });
  tone(s, { dur: 1.6, g: 0.028, f: hz(56), h: [1, 0.3, 0.2], a: 0.5, rel: 0.8 });
  hiss(s, { dur: 1.5, a: 0.4, rel: 0.8, g: 0.009, f: 3200, to: 6200, q: 1.2 });
  crackle(s, { dur: 1.3, rate: 14, g: 0.025, f: [3000, 7000] });
  return s;
}
export function ending(seed: number, mood: Mood): Take {
  if (mood === 'warm') return warm(seed);
  return mood === 'sly' ? sly(seed) : dry(seed);
}
/** Фагот докладывает, ему не отвечают. Дело закрыто. */
function dry(seed: number): Take {
  const s = take(4.8, seed, SR),
    q = 0.27,
    line: [t: number, m: number, d: number][] = [[0, 43, 0.5], [1, 50, 0.45], [2, 51, 0.45], [3, 50, 0.9], [5, 46, 0.45], [6, 45, 0.45], [7, 42, 1.3], [10, 43, 0.35]]; // prettier-ignore
  for (const [t, m, d] of line) low(s, 0.03 + t * q, m, d * q * 1.35, 0.75, REED);
  for (const [t, m] of [[0, 31], [3, 38], [5, 34], [7, 38], [10, 31]] as const) pizz(s, 0.03 + t * q, m, 0.8, 0.16); // prettier-ignore
  for (const t of [7, 7.33, 7.66, 8]) snare(s, 0.03 + t * q, t === 8 ? 0.5 : 0.24);
  // точка: папка закрылась, часы идут дальше
  tone(s, { at: 3.42, dur: 0.2, g: 0.4, f: [135, 60], a: 0.002, d: 0.045 });
  modes(s, wood(s.r, 185, 0.24), 0.34, 3.42, 0.6);
  modes(s, wood(s.r, 1500, 0.03, 0.4), 0.05, 3.95, 0.05);
  modes(s, wood(s.r, 1150, 0.03, 0.4), 0.05, 4.4, 0.05);
  return s;
}
/** Окно открыли, кто-то ушёл домой пешком. */
function warm(seed: number): Take {
  const s = take(6, seed, 24000);
  pad(s, 0, [53, 60, 64, 69], 1.75, 0.42);
  pad(s, 1.3, [50, 57, 65, 69], 1.7, 0.42);
  pad(s, 2.6, [46, 58, 62, 69], 1.6, 0.42);
  pad(s, 3.75, [41, 60, 65, 67, 72], 2.1, 0.5);
  for (const [t, m] of [[0.05, 41], [1.35, 38], [2.65, 34], [3.8, 29]] as const) pizz(s, t, m, 0.4, 0.28); // prettier-ignore
  for (const [t, m, g] of [[0.35, 81, 0.6], [0.68, 84, 0.65], [1.0, 88, 0.75], [1.65, 86, 0.7], [2.3, 81, 0.6], [2.65, 82, 0.65], [2.98, 86, 0.7], [3.3, 84, 0.7], [3.95, 89, 0.8], [4.4, 91, 0.45], [4.85, 96, 0.4]] as const) box(s, t, m, g, 1.4); // prettier-ignore
  return s;
}
/** На цыпочках мимо начальства, шляпа, поклон. */
function sly(seed: number): Take {
  const s = take(5.2, seed, SR),
    q = 0.235;
  [38, 45, 39, 45, 38, 44, 43, 42].forEach((m, i) => pizz(s, 0.03 + i * q * 1.5, m, 0.85, 0.12));
  for (const [t, m, d] of [[1, 69, 0.8], [2, 70, 0.4], [2.5, 69, 0.4], [3, 65, 1.3], [5, 68, 0.45], [5.6, 69, 0.45], [6.2, 74, 0.5], [7, 73, 0.5], [7.6, 72, 0.5], [8.2, 71, 1.5]] as const) trumpet(s, 0.03 + t * q, m, d * q * 1.25, 0.62, { muted: true }); // prettier-ignore
  for (let i = 0; i < 10; i++) hiss(s, { at: 0.03 + i * q * 1.5 * 0.5 + q * 0.75 * (i % 2 ? 0.12 : 0), g: 0.018, f: 6800, d: 0.012 }); // щёточки
  trumpet(s, 3.05, 69, 0.13, 0.5, { muted: true });
  pizz(s, 3.42, 50, 0.9, 0.16);
  pizz(s, 3.42, 57, 0.6, 0.16);
  pizz(s, 3.42, 66, 0.5, 0.16);
  modes(
    s,
    [
      [4180, 1.2, 0.5],
      [6930, 0.8, 0.3],
      [9400, 0.5, 0.15],
    ],
    0.16,
    3.85,
  ); // треугольник // prettier-ignore
  return s;
}

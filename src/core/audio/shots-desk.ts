// То, что звучит на столе: печати, бумага, ящик, еда.
import type { Shape } from '../../types.ts';
import { bar, crackle, hiss, jit, modes, take, tone, wob, wood } from './dsp.ts';
import type { Take } from './dsp.ts';

/** Характер печатей: тело, резонанс стола, длина, шлепок резины. */
const BODY: Record<Shape, { f: number; thud: number; len: number; rub: number; slap: number }> = {
  round: { f: 235, thud: 78, len: 0.2, rub: 1500, slap: 1 },
  square: { f: 178, thud: 66, len: 0.26, rub: 1050, slap: 1.25 },
  triangle: { f: 318, thud: 92, len: 0.15, rub: 2300, slap: 0.85 },
  pass: { f: 148, thud: 58, len: 0.3, rub: 900, slap: 1.1 },
  approve: { f: 262, thud: 74, len: 0.22, rub: 1250, slap: 1.15 },
};
/** Мокрый удар: резина шлёпает, дерево отвечает, стол гудит, краска отлипает. */
export function stamp(seed: number, shape: Shape): Take {
  const press = shape === 'pass',
    s = take(press ? 0.75 : 0.55, seed),
    { r } = s,
    b = BODY[shape],
    f = jit(r, b.f, 0.04);
  tone(s, { dur: 0.24, g: 0.85, f: [b.thud * 1.9, b.thud * 0.72], a: 0.0025, d: 0.055 });
  hiss(s, { g: 0.32 * b.slap, f: b.rub, to: b.rub * 0.35, d: 0.012, q: 0.6 });
  hiss(s, { g: 0.1, f: 3800, d: 0.004, q: 0.7 });
  modes(s, wood(r, f, b.len), 0.34, 0.001, 0.6);
  modes(s, wood(r, 96, 0.3, 1), 0.3, 0.004, 1.6); // крышка стола
  crackle(s, { at: 0.03, dur: 0.09, rate: 90, g: 0.03, f: [900, 3200] }); // звякнула мелочь
  if (press) {
    // «ка-чанк»: рычаг дошёл до упора, пружина вернула
    const at = jit(r, 0.135, 0.06);
    modes(s, bar(jit(r, 610, 0.03), 0.16, 0.5), 0.14, 0.002, 0.3);
    tone(s, { at, dur: 0.2, g: 0.6, f: [150, 62], a: 0.002, d: 0.045 });
    hiss(s, { at, g: 0.26, f: 1900, to: 500, d: 0.014 });
    modes(s, bar(jit(r, 840, 0.03), 0.2, 0.45), 0.2, at, 0.25);
    modes(s, wood(r, 205, 0.24), 0.3, at, 0.5);
    tone(s, { at: at + 0.03, dur: 0.32, g: 0.02, f: (t: number) => 330 + 60 * Math.sin(t * 210), d: 0.08 });
  } else hiss(s, { at: jit(r, 0.13, 0.1), g: 0.035, f: 1700, to: 3600, a: 0.018, d: 0.014, q: 1.6 });
  return s;
}
/** Сухой стук засохшей резины: ни шлепка, ни краски, обиженное дерево и пыль. */
export function stampDry(seed: number): Take {
  const s = take(0.36, seed),
    { r } = s;
  modes(s, wood(r, 420, 0.09, 0.6), 0.4, 0, 0.2);
  tone(s, { dur: 0.09, g: 0.25, f: [190, 95], d: 0.02 });
  hiss(s, { g: 0.12, f: 2600, d: 0.005 });
  hiss(s, { at: 0.05, g: 0.03, f: 4200, to: 1800, a: 0.03, d: 0.05, q: 0.5 });
  return s;
}
/** Лист: трение с неровной рукой, пара заломов, шлепок о стопку. */
export function paper(seed: number): Take {
  const len = 0.34 + (seed % 3) * 0.06,
    s = take(len + 0.16, seed),
    { r } = s,
    w = wob(r, 26, len),
    arc = (t: number) => Math.sin(Math.PI * Math.min(1, t / len)) ** 0.8 * Math.max(0.04, 0.45 + 0.55 * w(t));
  hiss(s, { dur: len, a: 0.03, rel: 0.06, g: 0.15, f: r.float(2600, 3400), to: r.float(4200, 6200), q: 0.55, mod: arc });
  hiss(s, { dur: len, a: 0.05, rel: 0.08, g: 0.06, f: 700, to: 1100, q: 0.8, mod: arc });
  crackle(s, { dur: len, rate: 110, g: 0.22, f: [1600, 6500], len: [0.0008, 0.004] });
  for (let i = 0; i < 2; i++) hiss(s, { at: r.float(0.05, len * 0.8), a: 0.002, d: 0.012, g: 0.16, f: r.float(1500, 2600), q: 1.4 });
  hiss(s, { at: len * 0.92, a: 0.003, d: 0.018, g: 0.12, f: 620, q: 0.6 });
  return s;
}
/** Дерево по дереву, внутри перекатываются скрепки, в конце — упор. */
export function drawer(seed: number): Take {
  const s = take(0.95, seed),
    { r } = s,
    w = wob(r, 38, 0.5),
    slide = (t: number) => (0.55 + 0.45 * w(t)) * Math.min(1, t / 0.08);
  modes(s, wood(r, 340, 0.08), 0.12, 0.005, 0.5);
  hiss(s, { dur: 0.5, g: 0.13, f: 310, to: 520, q: 1.1, rel: 0.04, mod: slide });
  hiss(s, { dur: 0.5, g: 0.05, f: 1300, to: 1900, q: 0.8, rel: 0.04, mod: slide });
  tone(s, {
    at: 0.06,
    dur: 0.36,
    g: 0.03,
    f: t => 236 + 70 * t + 9 * Math.sin(t * 90),
    h: [1, 0.6, 0.45, 0.3, 0.2],
    a: 0.06,
    rel: 0.1,
    mod: slide,
  });
  crackle(s, { at: 0.12, dur: 0.55, rate: 60, g: 0.12, f: [3000, 7500], len: [0.001, 0.005], q: 6, shape: k => 0.3 + 0.7 * k });
  tone(s, { at: 0.5, dur: 0.18, g: 0.42, f: [140, 66], d: 0.04, a: 0.002 });
  modes(s, wood(r, 190, 0.2), 0.3, 0.5, 0.8);
  for (let i = 0; i < 4; i++) modes(s, bar(r.float(2300, 4200), 0.07), 0.025, 0.53 + i * r.float(0.03, 0.05), 0.05);
  return s;
}
/** Резина в подушечке: чавк на входе, чмок на выходе. */
export function squish(seed: number): Take {
  const s = take(0.5, seed),
    { r } = s;
  hiss(s, { g: 0.22, f: 900, to: 260, a: 0.03, d: 0.045, q: 2.4 });
  crackle(s, { at: 0.02, dur: 0.2, rate: 150, g: 0.2, f: [380, 1500], len: [0.002, 0.007], q: 5, pow: 2 });
  tone(s, { dur: 0.16, g: 0.2, f: [170, 82], a: 0.015, d: 0.05 });
  tone(s, { at: jit(r, 0.27, 0.06), dur: 0.06, g: 0.17, f: [330, 900], a: 0.006, d: 0.018 });
  hiss(s, { at: 0.28, g: 0.09, f: 1300, to: 2600, a: 0.008, d: 0.014, q: 2 });
  return s;
}
/** Настольный звонок: молоточек, чашка с биениями. */
export function bell(seed: number): Take {
  const s = take(1.7, seed),
    f = 2180;
  hiss(s, { g: 0.05, f: 4200, d: 0.003 });
  modes(s, [[f, 1.5, 0.5], [f * 1.0032, 1.3, 0.35], [f * 2.61, 0.8, 0.22], [f * 2.617, 0.7, 0.14], [f * 4.62, 0.35, 0.09], [f * 0.5, 0.2, 0.05]], 0.4, 0.001); // prettier-ignore
  modes(s, wood(s.r, 520, 0.05), 0.09, 0);
  modes(s, wood(s.r, 700, 0.04), 0.03, 0.075);
  return s;
}
/** Мелкий щелчок: защёлка, рычажок, фарфор о стол. */
export function click(seed: number): Take {
  const s = take(0.13, seed),
    { r } = s;
  modes(s, wood(r, 1050, 0.035, 0.4), 0.22, 0, 0.05);
  hiss(s, { g: 0.07, f: 3100, d: 0.0025 });
  modes(s, wood(r, 1500, 0.025, 0.5), 0.09, jit(r, 0.032, 0.15), 0.05);
  return s;
}
/** Чай из блюдца: втянул, проглотил, выдохнул. */
export function slurp(seed: number): Take {
  const s = take(1.35, seed),
    { r } = s,
    w = wob(r, 46, 0.5);
  hiss(s, { dur: 0.46, a: 0.09, rel: 0.05, g: 0.17, f: 850, to: 2700, q: 3, mod: t => 0.5 + 0.5 * w(t) });
  crackle(s, { at: 0.05, dur: 0.42, rate: 190, g: 0.2, f: [700, 2500], len: [0.002, 0.006], q: 7, pow: 2, shape: k => k });
  tone(s, { at: 0.6, dur: 0.09, g: 0.24, f: [330, 130], a: 0.01, d: 0.03 });
  tone(s, { at: 0.68, dur: 0.08, g: 0.16, f: [150, 250], a: 0.012, d: 0.025 });
  hiss(s, { at: 0.84, dur: 0.42, a: 0.09, rel: 0.28, g: 0.055, f: 950, to: 520, q: 1.5 });
  return s;
}
/** Пять жевков: хруст корочки сменяется капустой. */
export function chew(seed: number): Take {
  const s = take(1.25, seed),
    { r } = s;
  for (let i = 0; i < 5; i++) {
    const at = i * 0.215 + r.float(0, 0.03),
      crust = 1 - i * 0.19;
    crackle(s, { at, dur: 0.075, rate: 420, g: 0.32 * crust, f: [1100, 5200], len: [0.0008, 0.003] });
    crackle(s, { at: at + 0.02, dur: 0.1, rate: 170, g: 0.24, f: [350, 1300], len: [0.002, 0.007], q: 4, pow: 2 });
    hiss(s, { at, g: 0.1, f: 520, to: 300, a: 0.015, d: 0.03, q: 1.2 });
    tone(s, { at, dur: 0.09, g: 0.12, f: [140, 85], a: 0.01, d: 0.03 });
  }
  return s;
}
/** Пуговица: нитка лопнула, хлопок, свист, рикошет от латуни, покатилась. */
export function pop(seed: number): Take {
  const s = take(1.75, seed),
    { r } = s;
  hiss(s, { g: 0.14, f: 5200, d: 0.002 });
  tone(s, { at: 0.012, dur: 0.07, g: 0.6, f: [420, 1250], a: 0.002, d: 0.018 });
  hiss(s, { at: 0.012, g: 0.2, f: 1500, d: 0.008 });
  tone(s, { at: 0.05, dur: 0.42, g: 0.045, f: [2300, 1150], a: 0.05, rel: 0.12, mod: t => 0.6 + 0.4 * Math.sin(t * 95) });
  modes(s, bar(jit(r, 2900, 0.03), 0.5, 0.4), 0.2, 0.5, 0.03);
  let at = 0.98,
    gap = 0.15;
  for (let i = 0; i < 9; i++) {
    modes(s, bar(jit(r, 1750, 0.03), 0.06, 0.5), 0.15 * 0.84 ** i, at, 0.05);
    at += gap;
    gap *= 0.72;
  }
  return s;
}

// То, что звучит в кабинете: дверь, шаги, часы, телефон, пневмопочта, чужое горе за стеной.
import { bar, bed, crackle, hiss, jit, modes, take, tone, wob, wood } from './dsp.ts';
import type { Take } from './dsp.ts';

/** Каблук: набойка, за ней носок; паркет отвечает и иногда поскрипывает. */
export function stepWood(seed: number): Take {
  const s = take(0.34, seed),
    { r } = s,
    f = r.float(330, 400);
  hiss(s, { g: 0.13, f: 2700, d: 0.0035, q: 0.8 });
  modes(s, wood(r, f, 0.085, 0.55), 0.3, 0, 0.18);
  tone(s, { dur: 0.08, g: 0.22, f: [150, 88], d: 0.018 });
  modes(s, wood(r, f * 0.8, 0.05), 0.07, jit(r, 0.075, 0.12), 0.5);
  if (seed % 4 === 1) tone(s, { at: 0.06, dur: 0.17, g: 0.014, f: [510, 640], h: [1, 0.7, 0.5, 0.4], a: 0.05, rel: 0.08 });
  return s;
}
/** Тот же каблук в ковре: только вес и ворс. */
export function stepRug(seed: number): Take {
  const s = take(0.24, seed);
  tone(s, { dur: 0.1, g: 0.4, f: [125, 68], a: 0.004, d: 0.024 });
  hiss(s, { g: 0.12, f: 480, to: 300, a: 0.004, d: 0.014, q: 0.6 });
  hiss(s, { at: 0.05, g: 0.025, f: 2100, a: 0.02, d: 0.02, q: 0.5 });
  return s;
}
export function tick(seed: number, hi: boolean): Take {
  const s = take(0.1, seed),
    { r } = s;
  modes(s, wood(r, hi ? 1650 : 1240, 0.03, 0.35), 0.3, 0, 0.03);
  hiss(s, { g: 0.05, f: hi ? 5200 : 4100, d: 0.0015 });
  modes(s, wood(r, 420, 0.05), 0.08, 0.001, 0.2);
  return s;
}
/** Скрип — рывки петли: частые импульсы, частота ползёт, корпус двери их окрашивает. */
function creak(s: Take, at: number, dur: number, f0: number, f1: number, g: number): void {
  const w = wob(s.r, 11, dur);
  let t = 0;
  while (t < dur) {
    const k = t / dur,
      f = f0 * (f1 / f0) ** k * (1 + 0.22 * w(t)),
      e = Math.sin(Math.PI * k) ** 0.6 * (0.55 + 0.45 * w((t * 1.7) % dur));
    modes(s, [[jit(s.r, 720, 0.02), 0.022, 0.8], [1390, 0.016, 0.6], [2480, 0.011, 0.35]], g * e, at + t); // prettier-ignore
    t += 1 / f;
  }
}
export function doorOpen(seed: number): Take {
  const s = take(0.95, seed),
    { r } = s;
  modes(s, bar(jit(r, 1150, 0.04), 0.06), 0.13, 0.002, 0.1);
  modes(s, wood(r, 480, 0.06), 0.2, 0.035, 0.2);
  creak(s, 0.09, 0.62, r.float(44, 58), r.float(120, 165), 0.32);
  hiss(s, { at: 0.08, dur: 0.6, a: 0.2, rel: 0.3, g: 0.02, f: 420, q: 0.6 });
  return s;
}
export function doorClose(seed: number): Take {
  const s = take(1.15, seed),
    { r } = s;
  creak(s, 0, 0.36, r.float(125, 150), r.float(60, 75), 0.17);
  tone(s, { at: 0.41, dur: 0.32, g: 0.75, f: [115, 52], a: 0.003, d: 0.06 });
  modes(s, wood(r, 128, 0.34), 0.42, 0.41, 1);
  hiss(s, { at: 0.41, g: 0.18, f: 650, to: 260, d: 0.022, q: 0.5 });
  modes(s, bar(jit(r, 1420, 0.03), 0.08), 0.12, 0.46, 0.08); // язычок замка
  modes(s, bar(jit(r, 980, 0.03), 0.07), 0.1, 0.5, 0.08);
  return s;
}
/** Костяшками по филёнке: три удара, средний слабее. */
export function knock(seed: number): Take {
  const s = take(0.72, seed),
    { r } = s;
  [0, 0.16, 0.315].forEach((t, i) => {
    const at = t + r.float(0, 0.014),
      g = [1, 0.75, 1.1][i]!;
    modes(s, wood(r, 205, 0.12), 0.5 * g, at, 0.7);
    tone(s, { at, dur: 0.1, g: 0.3 * g, f: [165, 105], a: 0.002, d: 0.022 });
    hiss(s, { at, g: 0.07 * g, f: 1100, d: 0.005 });
  });
  return s;
}
/** Две деревянные дудочки с мехами: дыхание, свист, заслонка. */
export function cuckoo(seed: number): Take {
  const s = take(1.05, seed),
    { r } = s,
    call = (at: number, f: number, dur: number) => {
      tone(s, {
        at,
        dur,
        g: 0.3,
        f: t => f * (1 - 0.05 * Math.exp(-t * 45)),
        h: [1, 0.1, 0.16, 0.02, 0.04],
        a: 0.022,
        rel: 0.09,
        mod: t => 1 + 0.05 * Math.sin(t * 40),
      });
      hiss(s, { at, dur, a: 0.012, rel: 0.09, g: 0.04, f: f * 2.1, q: 1.6 });
      hiss(s, { at, g: 0.05, f: 1900, a: 0.004, d: 0.008 });
    };
  modes(s, wood(r, 900, 0.03), 0.08, 0);
  call(0.05, 784, 0.23);
  call(0.42, 622, 0.36);
  modes(s, wood(r, 760, 0.03), 0.06, 0.86);
  return s;
}
/** Куранты в деревянном корпусе: четыре удара, корпус вздыхает. */
export function chime(seed: number): Take {
  const s = take(4.3, seed, 32000),
    { r } = s;
  [523.3, 415.3, 466.2, 311.1].forEach((f, i) => {
    const at = 0.01 + i * 0.56 + r.float(0, 0.012),
      last = i === 3 ? 1.35 : 1;
    // гонг-спираль: гул ниже ноты, нота с биением, терция колокола, верх
    modes(s, [[f * 0.5, 1.6, 0.35], [f, 1.9 * last, 1], [f * 1.004, 1.7 * last, 0.6], [f * 1.19, 0.9, 0.22], [f * 2.02, 1, 0.42], [f * 3.01, 0.5, 0.2], [f * 4.17, 0.28, 0.1]], 0.24 * last, at, 0.25); // prettier-ignore
    modes(s, wood(r, 210, 0.09), 0.1, at, 0.6);
  });
  return s;
}
/** Гудок в трубке: 425 Гц с сипом линии. */
export function dial(seed: number): Take {
  const s = take(1.5, seed, 32000);
  modes(s, wood(s.r, 1300, 0.03), 0.06, 0);
  tone(s, { at: 0.09, dur: 1.2, g: 0.2, f: 425, h: [1, 0.14, 0.09, 0.03], a: 0.012, rel: 0.02 });
  hiss(s, { at: 0.05, dur: 1.4, a: 0.03, rel: 0.1, g: 0.012, f: 1500, q: 0.6 });
  return s;
}
/** Трель старого аппарата: молоточек мечется между двумя чашками. */
export function ring(seed: number): Take {
  const s = take(1.75, seed),
    { r } = s,
    cup = (f: number, g: number, at: number) =>
      modes(s, [[f, 0.4, 0.6], [f * 2.03, 0.24, 0.3], [f * 2.74, 0.16, 0.24], [f * 4.3, 0.08, 0.12]], g, at, 0.05); // prettier-ignore
  for (let i = 0; i < 23; i++) {
    const at = i * 0.0435 + r.float(0, 0.003),
      g = (i < 2 ? 0.7 : 1) * r.float(0.16, 0.2);
    cup(i % 2 ? 1435 : 1690, g, at);
    if (i % 2) hiss(s, { at, g: 0.02, f: 3600, d: 0.003 });
  }
  modes(s, wood(r, 310, 0.1), 0.05, 0, 0.4);
  return s;
}
/** Кто-то плачет в коридоре: всхлипы, вдох с дрожью, сморкание. */
export function sob(seed: number): Take {
  const s = take(1.7, seed, 32000),
    { r } = s,
    base = r.float(400, 470);
  let at = 0.02;
  for (let i = 0; i < 4; i++) {
    const f = base * [1.18, 1.05, 1.12, 0.88][i]!,
      dur = i === 3 ? 0.34 : 0.15;
    tone(s, {
      at,
      dur,
      g: 0.2,
      f: t => f * (1.06 - (0.3 * t) / dur) * (1 + 0.02 * Math.sin(t * 46)),
      h: [1, 0.55, 0.3, 0.12, 0.05],
      a: 0.035,
      rel: 0.06,
    });
    hiss(s, { at: at + dur * 0.8, dur: 0.07, a: 0.03, g: 0.05, f: 1500, to: 2300, q: 1.4 });
    at += dur + r.float(0.05, 0.08);
  }
  // платок
  tone(s, {
    at: 1.18,
    dur: 0.36,
    g: 0.13,
    f: t => 190 + 70 * Math.sin(t * 8.6) + 26 * Math.sin(t * 170),
    h: [1, 0.8, 0.7, 0.55, 0.4, 0.3],
    a: 0.03,
    rel: 0.1,
  });
  hiss(s, { at: 1.18, dur: 0.36, a: 0.03, rel: 0.1, g: 0.05, f: 900, q: 0.8 });
  return s;
}
/** Капсула несётся по трубе: вдох компрессора, гул нарастает и подходит к столу, стыки «тук-тук-тук». */
export function whoosh(seed: number): Take {
  const s = take(1.15, seed),
    { r } = s,
    w = wob(r, 17, 1),
    near = (t: number) => (0.16 + 0.84 * (t / 0.98) ** 2.2) * (0.75 + 0.25 * w(t));
  hiss(s, { g: 0.05, f: 2600, to: 900, a: 0.02, d: 0.03 });
  hiss(s, { dur: 1.02, a: 0.08, rel: 0.07, g: 0.2, f: 420, to: 1500, q: 1.7, mod: near });
  hiss(s, { dur: 1.02, a: 0.2, rel: 0.05, g: 0.05, f: 2400, to: 5200, q: 0.8, mod: near });
  tone(s, { dur: 1.02, g: 0.09, f: [118, 236], h: [1, 0.55, 0.42, 0.2, 0.12], a: 0.1, rel: 0.05, mod: near });
  let t = 0.16,
    gap = 0.17;
  while (t < 0.98) {
    modes(s, bar(jit(r, 760, 0.05), 0.07, 0.5), 0.17 * near(t), t, 0.1);
    t += gap;
    gap *= 0.8;
    if (gap < 0.05) gap = 0.05;
  }
  return s;
}
/** Прилетела: латунный стакан, амортизатор, выдох воздуха, крышка подпрыгнула. */
export function thunk(seed: number): Take {
  const s = take(0.95, seed),
    { r } = s,
    f = jit(r, 415, 0.03);
  tone(s, { dur: 0.22, g: 0.75, f: [185, 70], a: 0.002, d: 0.045 });
  hiss(s, { g: 0.22, f: 1400, to: 500, d: 0.012 });
  modes(s, [[f, 0.42, 0.5], [f * 1.51, 0.34, 0.42], [f * 2.63, 0.26, 0.36], [f * 4.1, 0.17, 0.22], [f * 6.6, 0.09, 0.12]], 0.3, 0.001, 0.15); // prettier-ignore
  hiss(s, { at: 0.05, dur: 0.42, a: 0.02, rel: 0.3, d: 0.11, g: 0.075, f: 3600, to: 1500, q: 0.6 });
  [0.17, 0.265, 0.32].forEach((at, i) => modes(s, bar(jit(r, 1320, 0.03), 0.09, 0.5), 0.13 * 0.55 ** i, at, 0.08));
  return s;
}

// ─────────── фон: редкие события за стенами ───────────
/** Машинка за стеной: строка с заминками, звоночек, каретка. */
export function typing(seed: number): Take {
  const s = take(3.6, seed, 22050),
    { r } = s,
    key = (at: number, g: number) => {
      modes(s, wood(r, 520, 0.05), 0.2 * g, at, 0.3);
      hiss(s, { at, g: 0.06 * g, f: 1500, d: 0.005 });
      hiss(s, { at: at + 0.045, g: 0.02 * g, f: 1100, d: 0.004 });
    };
  let at = 0.05;
  while (at < 2.3) {
    key(at, r.float(0.55, 1));
    at += r.chance(0.16) ? r.float(0.24, 0.42) : r.float(0.085, 0.15);
  }
  modes(s, [[1980, 0.5, 0.5], [4020, 0.2, 0.2]], 0.1, 2.45); // prettier-ignore
  hiss(s, { at: 2.75, dur: 0.42, a: 0.04, g: 0.05, f: 900, to: 1500, q: 1, mod: t => 0.6 + 0.4 * Math.sin(t * 190) });
  modes(s, wood(r, 260, 0.12), 0.32, 3.17, 0.5);
  return s;
}
/** Воробьи на карнизе спорят. */
export function sparrows(seed: number): Take {
  const s = take(1.9, seed, 32000),
    { r } = s;
  let at = 0.03;
  while (at < 1.6) {
    const f = r.float(3300, 4700),
      dur = r.float(0.035, 0.085),
      up = r.chance(0.5) ? 1.28 : 0.72;
    tone(s, {
      at,
      dur,
      g: r.float(0.05, 0.2),
      f: t => f * (1 + (up - 1) * Math.sin((Math.PI * t) / dur)),
      h: [1, 0.12],
      a: 0.008,
      rel: 0.02,
    });
    at += dur + (r.chance(0.25) ? r.float(0.16, 0.34) : r.float(0.03, 0.09));
  }
  return s;
}
/** Сверчок за плинтусом: три-четыре трели. */
export function cricket(seed: number): Take {
  const s = take(1.9, seed, 32000),
    { r } = s,
    f = r.float(4150, 4500);
  for (let i = 0, n = r.int(3, 4); i < n; i++)
    for (let k = 0; k < 4; k++)
      tone(s, { at: 0.03 + i * 0.43 + k * 0.034, dur: 0.026, g: 0.12 * (0.6 + 0.13 * k), f, h: [1, 0.05], a: 0.008, rel: 0.012 });
  return s;
}
/** Батарея: воздух булькнул, труба щёлкнула. */
export function pipe(seed: number): Take {
  const s = take(1.6, seed, 22050),
    { r } = s;
  modes(s, bar(jit(r, 640, 0.08), 0.5, 0.7), 0.3, 0.01, 0.4);
  modes(s, bar(jit(r, 600, 0.08), 0.4, 0.8), 0.13, r.float(0.24, 0.4), 0.5);
  for (let i = 0, at = 0.6; i < 6; i++) {
    const f = r.float(210, 380);
    tone(s, { at, dur: 0.07, g: 0.1, f: [f, f * 1.7], a: 0.012, d: 0.025 });
    at += r.float(0.06, 0.16);
  }
  return s;
}
/** Петля: гул стояка и воздух комнаты. */
export function hum(seed: number): Take {
  const s = take(7, seed, 22050, true),
    { d, sr } = s,
    a = wob(s.r, 0.7, 7);
  // целое число периодов на круг — стыка не слышно
  for (const [f, g] of [
    [58, 0.1],
    [116, 0.13],
    [174, 0.055],
    [233, 0.05],
    [349, 0.018],
  ] as const) {
    // prettier-ignore
    const w = (2 * Math.PI * Math.round(f * 7)) / d.length,
      c = 2 * Math.cos(w),
      ph = s.r.float(0, 6);
    let y0 = Math.sin(ph),
      y1 = Math.sin(ph - w),
      m = 1;
    for (let i = 0; i < d.length; i++) {
      if ((i & 15) === 0) m = 1 + 0.35 * a(i / sr);
      d[i]! += g * m * y0;
      [y0, y1] = [c * y0 - y1, y0];
    }
  }
  air(s, 330, 0.05, a);
  air(s, 1250, 0.012, a);
  return s;
}
/** Петля дождя: ровный шелест и капли по карнизу. */
export function rain(seed: number): Take {
  const s = take(6, seed, 32000, true),
    a = wob(s.r, 0.8, 6);
  air(s, 2600, 0.09, a);
  air(s, 700, 0.05, a);
  crackle(s, { dur: 6, rate: 55, g: 0.22, f: [900, 4200], len: [0.0012, 0.005], q: 4, pow: 5 });
  for (let i = 0; i < 9; i++) tone(s, { at: s.r.float(0, 5.7), dur: 0.09, g: 0.09, f: [s.r.float(520, 760), 900], a: 0.003, d: 0.02 });
  return s;
}
const air = (s: Take, f: number, g: number, a: (t: number) => number) => bed(s, { f, g, q: 0.45, mod: t => 1 + 0.3 * a(t) });

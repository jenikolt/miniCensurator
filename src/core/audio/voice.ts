// Голос начальства в трубке: слов не разобрать, а смысл ясен. Каждый слог синтезируется заново, 16 кГц.
import { Rng } from '../rng.ts';
import { hiss, take, tone } from './dsp.ts';
import type { Take } from './dsp.ts';

export type Tone = 'say' | 'ask' | 'bark' | 'sigh' | 'cough';
/** Форманты: а о у э и ы. */
const VOWELS = [[720, 1150], [500, 860], [340, 700], [520, 1750], [310, 2150], [350, 1400]] as const; // prettier-ignore
const VOICE = Array.from({ length: 16 }, (_, i) => (i + 1) ** -0.75);

export interface Syllable {
  kind: Tone;
  /** Высота в начале и в конце, Гц. */
  f0: number;
  f1: number;
  dur: number;
  g: number;
}
/** Два резонанса, едущих от гласной к гласной, и полоса телефонной линии. */
function mouth(s: Take, from: readonly [number, number], to: readonly [number, number], dur: number, size: number): void {
  const { d, sr } = s,
    st = new Float64Array(4),
    c = new Float64Array(6);
  for (let i = 0; i < d.length; i++) {
    if ((i & 15) === 0) {
      const k = Math.min(1, i / sr / dur) ** 0.7;
      for (let q = 0; q < 2; q++) {
        const f = (from[q]! + (to[q]! - from[q]!) * k) * size,
          w = Math.tan((Math.PI * Math.min(f, 3400)) / sr),
          res = q ? 0.12 : 0.17;
        c[q * 3] = 1 / (1 + w * (w + res));
        c[q * 3 + 1] = w * c[q * 3]!;
        c[q * 3 + 2] = w * c[q * 3 + 1]!;
      }
    }
    const x = d[i]!;
    let y = x * 0.06;
    for (let q = 0; q < 2; q++) {
      const s1 = st[q * 2]!,
        s2 = st[q * 2 + 1]!,
        v3 = x - s2,
        v1 = c[q * 3]! * s1 + c[q * 3 + 1]! * v3,
        v2 = s2 + c[q * 3 + 1]! * s1 + c[q * 3 + 2]! * v3;
      st[q * 2] = 2 * v1 - s1;
      st[q * 2 + 1] = 2 * v2 - s2;
      y += v1 * (q ? 0.2 : 0.3);
    }
    d[i] = Math.tanh(y * 2.2); // угольный микрофон
  }
}
export function syllable(seed: number, y: Syllable): Take {
  const s = take(y.dur + 0.05, seed, 16000),
    { r } = s,
    from = r.pick(VOWELS),
    to = r.pick(VOWELS),
    size = Math.min(1.35, Math.max(0.85, (y.f0 / 125) ** 0.3));
  if (y.kind === 'cough') {
    for (const at of [0, 0.19]) {
      hiss(s, { at, g: 0.5, f: 900, a: 0.006, d: 0.035, q: 0.7 });
      tone(s, { at: at + 0.01, dur: 0.12, g: 0.4, f: [y.f0 * 1.1, y.f0 * 0.6], h: VOICE, a: 0.008, d: 0.05 });
    }
    mouth(s, VOWELS[1], VOWELS[2], y.dur, size);
    return s;
  }
  const sigh = y.kind === 'sigh',
    ratio = y.f1 / y.f0;
  // согласная: смычка, шипение или мычание
  const start = r.pick(['b', 's', 'm'] as const),
    a = sigh ? 0.09 : start === 'm' ? 0.035 : 0.012;
  if (!sigh && start === 's') hiss(s, { g: 0.16, f: 2700, a: 0.008, d: 0.014 });
  tone(s, {
    dur: y.dur,
    g: sigh ? 0.2 : 0.5,
    f: t => y.f0 * ratio ** (t / y.dur) * (1 + 0.018 * Math.sin(t * 52 + seed)),
    h: VOICE,
    a,
    rel: sigh ? y.dur * 0.55 : 0.035,
  });
  if (sigh) hiss(s, { dur: y.dur, g: 0.34, f: 1300, to: 600, a: 0.12, rel: y.dur * 0.5, q: 0.6 });
  mouth(s, sigh ? VOWELS[0] : from, sigh ? VOWELS[2] : to, y.dur, size);
  return s;
}
/** Ведёт интонацию: фразы по 4–9 слогов, в конце вопрос, точка, вздох или «кхм». */
export class Speaker {
  private r = new Rng();
  private kind: Tone = 'say';
  private i = 0;
  private n = 0;
  private skip = 0;
  private last = -9;
  private odd = false;
  /** now — секунды; null — перевод дыхания. */
  next(now: number, pitch: number, tone?: Tone): Syllable | null {
    const { r } = this,
      base = 122 * pitch;
    if (now - this.last > 0.6) this.phrase(); // новая реплика
    this.last = now;
    if (tone === 'sigh' || tone === 'cough') return this.noise(tone, base);
    if (this.skip > 0) {
      this.skip--;
      return null;
    }
    if (this.i >= this.n) {
      this.phrase();
      // между фразами: через раз просто пауза, иногда вздох или кашель
      this.odd = !this.odd;
      if (this.odd || r.chance(0.4)) return null;
      return this.noise(r.chance(0.6) ? 'sigh' : 'cough', base);
    }
    const kind = tone ?? this.kind,
      k = this.i / Math.max(1, this.n - 1),
      end = this.n - 1 - this.i,
      accent = this.i % 3 === 1 ? 1.13 : 1;
    this.i++;
    let f = base * accent * r.float(0.93, 1.07),
      ratio = r.float(0.86, 1.05),
      dur = r.float(0.1, 0.14),
      g = accent > 1 ? 1 : 0.82;
    if (kind === 'ask') {
      f *= 0.95 + 0.12 * k;
      if (end === 1) f *= 1.12;
      if (end === 0) [f, ratio, dur, g] = [base * 1.22, 1.75, 0.24, 1];
    } else if (kind === 'bark') {
      f = base * (end ? 1.22 : 1.5) * r.float(0.98, 1.02);
      ratio = end ? 0.94 : 0.62;
      dur = end ? 0.085 : 0.2;
      g = 1.15;
    } else {
      f *= 1.16 - 0.3 * k;
      if (end === 0) [ratio, dur] = [0.68, 0.2];
    }
    return { kind, f0: f, f1: f * ratio, dur, g };
  }
  private noise(kind: 'sigh' | 'cough', base: number): Syllable {
    this.skip = kind === 'sigh' ? 4 : 3;
    return kind === 'sigh'
      ? { kind, f0: base * 1.25, f1: base * 0.66, dur: 0.58, g: 0.8 }
      : { kind, f0: base, f1: base * 0.6, dur: 0.38, g: 0.8 };
  }
  private phrase(): void {
    this.kind = this.r.pick(['say', 'say', 'ask', 'ask', 'bark'] as const);
    this.n = this.r.int(4, 9);
    this.i = 0;
    this.skip = 0;
  }
}

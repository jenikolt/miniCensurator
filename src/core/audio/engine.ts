// Тракт: четыре шины, комната, предел громкости, голоса с лимитом.
import { Rng } from '../rng.ts';
import type { Bus } from './bank.ts';

/** Кабинет: ближние отражения от шкафа и стены, короткий тёмный хвост (ковёр и шторы съедают верх). */
export function impulse(sr: number, sec = 0.5): [Float32Array<ArrayBuffer>, Float32Array<ArrayBuffer>] {
  const side = (c: number) => {
    const n = Math.round(sec * sr),
      d = new Float32Array(n),
      r = new Rng(41 + c * 7);
    let lp = 0,
      e = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n;
      lp += (r.next() * 2 - 1 - lp) * (0.42 * (1 - k) ** 1.6 + 0.04);
      d[i] = lp * Math.exp(-7 * k) * Math.min(1, Math.max(0, i / sr - 0.006) / 0.012) * (1 - k);
    }
    for (let q = 0; q < 7; q++) {
      const i = Math.round((0.0045 + 0.034 * r.next()) * sr),
        g = (0.55 - q * 0.05) * (r.chance(0.5) ? -1 : 1);
      for (let j = 0; j < 30; j++) d[i + j]! += g * Math.exp(-j / 7);
    }
    for (const v of d) e += v * v;
    return d.map(v => v / Math.sqrt(e));
  };
  return [side(0), side(1)];
}
export interface Voice {
  src: AudioBufferSourceNode;
  g: GainNode;
  nodes: AudioNode[];
  level: number;
  end: number;
  name: string;
}
/** Доля комнаты в каждой шине. */
const SEND: Record<Bus, number> = { desk: 0.13, room: 0.34, far: 0.3, line: 0.02 };

export class Engine {
  readonly ac: BaseAudioContext;
  readonly bus: Record<Bus, AudioNode>;
  readonly max: number;
  private voices = new Set<Voice>();
  private master: GainNode;
  constructor(ac: BaseAudioContext, max = 18) {
    this.ac = ac;
    this.max = max;
    const gain = (v: number) => {
        const g = ac.createGain();
        g.gain.value = v;
        return g;
      },
      filter = (type: BiquadFilterType, f: number) => {
        const b = ac.createBiquadFilter();
        b.type = type;
        b.frequency.value = f;
        b.Q.value = 0.5;
        return b;
      },
      sum = gain(0.85),
      comp = ac.createDynamicsCompressor(),
      soft = ac.createWaveShaper(),
      rev = ac.createConvolver(),
      [l, r] = impulse(ac.sampleRate),
      room = ac.createBuffer(2, l.length, ac.sampleRate);
    comp.threshold.value = -12;
    comp.knee.value = 10;
    comp.ratio.value = 5;
    comp.attack.value = 0.003;
    comp.release.value = 0.16;
    // страховка: до 0.65 прямая, дальше скругление, выше 0.92 не бывает
    soft.curve = Float32Array.from({ length: 1025 }, (_, i) => {
      const x = i / 512 - 1,
        m = Math.abs(x);
      return Math.sign(x) * (m < 0.65 ? m : 0.65 + 0.27 * Math.tanh((m - 0.65) / 0.27));
    });
    this.master = gain(1);
    sum.connect(comp).connect(soft).connect(this.master).connect(ac.destination);
    room.copyToChannel(l, 0);
    room.copyToChannel(r, 1);
    rev.normalize = false;
    rev.buffer = room;
    rev.connect(sum);
    const make = (b: Bus, ...chain: BiquadFilterNode[]): AudioNode => {
      const out = gain(1);
      [...chain, out].reduce((from, to) => from.connect(to) as typeof to);
      out.connect(sum);
      out.connect(gain(SEND[b])).connect(rev);
      return chain[0] ?? out;
    };
    this.bus = {
      desk: make('desk'),
      room: make('room'),
      far: make('far', filter('lowpass', 2600)), // за стеной
      line: make('line', filter('highpass', 320), filter('lowpass', 3300)), // трубка
    };
  }
  /** Общий кран, без щелчка. */
  open(on: boolean): void {
    this.master.gain.setTargetAtTime(on ? 1 : 0, this.ac.currentTime, on ? 0.03 : 0.015);
  }
  get count(): number {
    return this.voices.size;
  }
  play(b: AudioBuffer, o: { name: string; bus: Bus; gain?: number; rate?: number; pan?: number; loop?: boolean; dest?: AudioNode }): Voice {
    const { ac } = this;
    if (this.voices.size >= this.max) this.steal();
    const src = ac.createBufferSource(),
      g = ac.createGain(),
      nodes: AudioNode[] = [src, g],
      rate = o.rate ?? 1,
      level = o.gain ?? 1;
    src.buffer = b;
    src.loop = !!o.loop;
    src.playbackRate.value = rate;
    g.gain.value = level;
    src.connect(g);
    let tail: AudioNode = g;
    if (o.pan) {
      const p = ac.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, o.pan));
      tail = g.connect(p);
      nodes.push(p);
    }
    tail.connect(this.bus[o.bus]);
    const v: Voice = { src, g, nodes, level, end: o.loop ? Infinity : ac.currentTime + b.duration / rate, name: o.name };
    this.voices.add(v);
    src.onended = () => {
      this.voices.delete(v);
      for (const n of nodes) n.disconnect();
    };
    src.start();
    return v;
  }
  /** Место новому: уходит тот, кому осталось меньше всего звучать. Петли не трогаем. */
  private steal(): void {
    let worst: Voice | null = null;
    for (const v of this.voices) if (v.end < (worst?.end ?? Infinity)) worst = v;
    if (worst) this.hush(worst);
  }
  /** Оборвать без щелчка. */
  hush(v: Voice, tau = 0.008): void {
    if (!this.voices.delete(v)) return;
    const now = this.ac.currentTime;
    v.g.gain.setTargetAtTime(0, now, tau);
    v.src.stop(now + tau * 7);
  }
  hushAll(name: string): void {
    for (const v of this.voices) if (v.name === name) this.hush(v, 0.02);
  }
}

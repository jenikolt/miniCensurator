// Книга звуков: рецепт, громкость, место. Заготовки пекутся при первой надобности или заранее по одной.
import { finish } from './dsp.ts';
import type { Take } from './dsp.ts';
import type { Shape } from '../../types.ts';
import * as desk from './shots-desk.ts';
import * as room from './shots-room.ts';
import * as tunes from './tunes.ts';

export type Bus = 'desk' | 'room' | 'far' | 'line';
export interface Def {
  make: (seed: number) => Take;
  /** Громкость на слух, дБ. */
  lv: number;
  bus: Bus;
  /** −1 слева … 1 справа. */
  pan?: number;
  /** Сколько разных дублей держать. */
  n?: number;
  /** Разброс высоты, доля. */
  jit?: number;
}
const st = (shape: Shape, lv: number): Def => ({ make: s => desk.stamp(s, shape), lv, bus: 'desk', n: 3, jit: 0.025 });

// Порядок — очередь заготовки: сначала то, что понадобится раньше.
export const BOOK = {
  stampRound: st('round', -9.5),
  paper: { make: desk.paper, lv: -23, bus: 'desk', n: 4, jit: 0.06 },
  knock: { make: room.knock, lv: -17, bus: 'room', pan: -0.1, n: 2, jit: 0.03 },
  doorOpen: { make: room.doorOpen, lv: -22, bus: 'room', pan: -0.1, n: 2, jit: 0.04 },
  stepWood: { make: room.stepWood, lv: -23, bus: 'room', n: 5, jit: 0.05 },
  stepRug: { make: room.stepRug, lv: -26, bus: 'room', n: 3, jit: 0.05 },
  stampSquare: st('square', -9),
  stampTriangle: st('triangle', -10),
  stampPass: st('pass', -9),
  click: { make: desk.click, lv: -24, bus: 'desk', n: 3, jit: 0.05 },
  doorClose: { make: room.doorClose, lv: -15.5, bus: 'room', pan: -0.1, n: 2, jit: 0.03 },
  tickHi: { make: s => room.tick(s, true), lv: -38, bus: 'room', pan: 0.15, n: 2, jit: 0.015 },
  tickLo: { make: s => room.tick(s, false), lv: -38, bus: 'room', pan: 0.15, n: 2, jit: 0.015 },
  chime: { make: room.chime, lv: -20.5, bus: 'room', pan: 0.12, jit: 0 },
  whoosh: { make: room.whoosh, lv: -19, bus: 'room', pan: 0.35, n: 2, jit: 0.05 },
  thunk: { make: room.thunk, lv: -14, bus: 'desk', pan: 0.3, n: 2, jit: 0.03 },
  order: { make: tunes.order, lv: -21.5, bus: 'room', n: 2, jit: 0 },
  archive: { make: tunes.archive, lv: -25, bus: 'room', n: 3, jit: 0 },
  bell: { make: desk.bell, lv: -19, bus: 'desk', jit: 0.004 },
  sob: { make: room.sob, lv: -27, bus: 'far', pan: -0.5, n: 2, jit: 0.06 },
  drawer: { make: desk.drawer, lv: -18, bus: 'desk', pan: 0.25, n: 2, jit: 0.04 },
  cuckoo: { make: room.cuckoo, lv: -20, bus: 'room', pan: 0.15, jit: 0.004 },
  slurp: { make: desk.slurp, lv: -21, bus: 'desk', n: 2, jit: 0.05 },
  dial: { make: room.dial, lv: -25, bus: 'line', pan: -0.2, jit: 0 },
  ring: { make: room.ring, lv: -16, bus: 'desk', pan: -0.3, n: 2, jit: 0.004 },
  chew: { make: desk.chew, lv: -20, bus: 'desk', n: 2, jit: 0.05 },
  pop: { make: desk.pop, lv: -15, bus: 'desk', jit: 0.03 },
  typing: { make: room.typing, lv: -35, bus: 'far', pan: 0.6, n: 2, jit: 0.02 },
  sparrows: { make: room.sparrows, lv: -36, bus: 'room', pan: -0.7, n: 2, jit: 0.04 },
  cricket: { make: room.cricket, lv: -41, bus: 'room', pan: -0.45, n: 2, jit: 0.02 },
  pipe: { make: room.pipe, lv: -37, bus: 'room', pan: -0.6, n: 2, jit: 0.06 },
  hum: { make: room.hum, lv: -43, bus: 'far' },
  rain: { make: room.rain, lv: -39, bus: 'far' },
  squish: { make: desk.squish, lv: -18, bus: 'desk', n: 3, jit: 0.05 },
  stampApprove: st('approve', -9),
  stampDry: { make: desk.stampDry, lv: -18, bus: 'desk', n: 3, jit: 0.04 },
  endDry: { make: s => tunes.ending(s, 'dry'), lv: -21.5, bus: 'room', jit: 0 },
  endWarm: { make: s => tunes.ending(s, 'warm'), lv: -23, bus: 'room', jit: 0 },
  endSly: { make: s => tunes.ending(s, 'sly'), lv: -22, bus: 'room', jit: 0 },
} as const satisfies Record<string, Def>;
export type Name = keyof typeof BOOK;
export const NAMES = Object.keys(BOOK) as Name[];
export const def = (n: Name): Def => BOOK[n];

export const bake = (name: Name, i: number): Take => {
  const d = def(name),
    t = d.make(1 + i + 17 * NAMES.indexOf(name));
  finish(t, d.lv);
  return t;
};
export class Bank {
  private ac: BaseAudioContext;
  private made = new Map<string, AudioBuffer>();
  private last = new Map<Name, number>();
  private queue: [Name, number][] = [];
  constructor(ac: BaseAudioContext) {
    this.ac = ac;
    // сначала по дублю каждого, потом остальные дубли
    for (let i = 0; i < 5; i++) for (const n of NAMES) if (i < (def(n).n ?? 1)) this.queue.push([n, i]);
  }
  private build(name: Name, i: number): AudioBuffer {
    const key = name + i;
    let b = this.made.get(key);
    if (!b) {
      b = toBuffer(this.ac, bake(name, i));
      this.made.set(key, b);
    }
    return b;
  }
  /** Очередной дубль, не тот же, что в прошлый раз. Берёт готовые; если нет ни одного — печёт. */
  get(name: Name): AudioBuffer {
    const n = def(name).n ?? 1,
      last = this.last.get(name) ?? -1,
      ready = Array.from({ length: n }, (_, i) => i).filter(i => this.made.has(name + i)),
      fresh = ready.filter(i => i !== last),
      pool = fresh.length ? fresh : ready,
      i = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    this.last.set(name, i);
    return this.build(name, i);
  }
  /** Испечь один следующий дубль. Зовётся из редких событий, поэтому без таймеров. */
  warm(): void {
    while (this.queue.length) {
      const [name, i] = this.queue.shift()!;
      if (this.made.has(name + i)) continue;
      this.build(name, i);
      return;
    }
  }
}
export function toBuffer(ac: BaseAudioContext, t: Take): AudioBuffer {
  const b = ac.createBuffer(1, t.d.length, t.sr);
  b.copyToChannel(t.d, 0);
  return b;
}

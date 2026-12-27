// Фон кабинета: две тихие петли и редкие события за стеной. Свой такт не заводит — его зовут из tick().
import type { Engine, Voice } from './engine.ts';
import type { Name } from './bank.ts';

const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
/** Событие: средняя пауза в секундах и вес по времени дня. */
const EVENTS: { name: Name; gap: number; weight: (evening: number, wet: boolean) => number }[] = [
  { name: 'typing', gap: 15, weight: e => 1 - smooth(0.82, 0.95, e) },
  { name: 'sparrows', gap: 9, weight: e => 1 - smooth(0.25, 0.42, e) },
  { name: 'pipe', gap: 34, weight: () => 1 },
  { name: 'cricket', gap: 5.5, weight: (e, wet) => (wet ? 0 : smooth(0.7, 0.85, e)) },
];
export class Ambience {
  private engine: Engine;
  private shot: (n: Name, gain: number) => void;
  private loop: (n: Name) => Voice;
  private hum: Voice | null = null;
  private rain: Voice | null = null;
  private due = new Map<Name, number>();
  private set = new Map<Voice, number>();
  level = 0;
  evening = 0;
  /** Сегодня дождь или сверчок: решается утром. */
  wet = Math.random() < 0.5;
  constructor(engine: Engine, shot: (n: Name, gain: number) => void, loop: (n: Name) => Voice) {
    this.engine = engine;
    this.shot = shot;
    this.loop = loop;
  }
  private glide(v: Voice, to: number): void {
    if (Math.abs((this.set.get(v) ?? 0) - to) < 0.01) return;
    v.g.gain.setTargetAtTime(to, this.engine.ac.currentTime, 0.6);
    this.set.set(v, to);
  }
  private keep(v: Voice | null, name: Name, to: number): Voice | null {
    if (to < 0.01) {
      if (v) {
        this.engine.hush(v, 0.4);
        this.set.delete(v);
      }
      return null;
    }
    const w = v ?? this.loop(name);
    this.glide(w, to);
    return w;
  }
  /** Можно звать хоть каждый кадр: одинаковые значения ничего не стоят. */
  to(level: number, evening: number): void {
    if (evening < 0.2 && this.evening > 0.6) this.wet = Math.random() < 0.5;
    this.level = Math.min(1, Math.max(0, level));
    this.evening = Math.min(1, Math.max(0, evening));
    this.hum = this.keep(this.hum, 'hum', this.level);
    this.rain = this.keep(this.rain, 'rain', this.wet ? this.level * smooth(0.6, 0.85, this.evening) : 0);
  }
  tick(): void {
    if (this.level < 0.05) return;
    const now = this.engine.ac.currentTime;
    for (const e of EVENTS) {
      const w = e.weight(this.evening, this.wet);
      if (w < 0.1) {
        this.due.delete(e.name);
        continue;
      }
      const at = this.due.get(e.name);
      if (at === undefined || now >= at)
        this.due.set(e.name, now + e.gap * (at === undefined ? 0.2 + Math.random() * 0.6 : 0.6 + Math.random() * 0.9));
      if (at !== undefined && now >= at) {
        this.shot(e.name, w * this.level * (0.7 + Math.random() * 0.3));
        return; // по одному событию за раз
      }
    }
  }
}

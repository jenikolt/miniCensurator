// Общее биение для всего живого. Игра каждый кадр зовёт body.update(dt), а тело передаёт такт остальным:
// секретарша моргает, бумага гнётся, труба гудит.
type Beat = (dt: number) => void;
const beats = new Set<Beat>();

/** Подписаться на каждый кадр; вернёт отписку. */
export function onPulse(beat: Beat): () => void {
  beats.add(beat);
  return () => void beats.delete(beat);
}
export function pulse(dt: number): void {
  for (const beat of [...beats]) beat(dt);
}

export const clamp = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number): number => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** Плавное приближение к цели, не зависящее от частоты кадров. */
export const damp = (from: number, to: number, speed: number, dt: number): number => mix(from, to, 1 - Math.exp(-speed * dt));

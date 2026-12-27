// Сюжет дня: указания, звонки, реакции и финалы. Владелец — сценарист. Устройство — docs/STORY.md.
import type { Rng } from '../../core/rng.ts';
import type { Beat, Day } from '../../types.ts';
import { SCRIPTS } from './days/index.ts';
import { WORKS } from './own.ts';

export { react } from './react.ts';
export { ending } from './endings.ts';

/** Сколько последних дней не повторять. */
export const REMEMBER = 5;

/** last — id прошлых дней, свежие в конце: не повторяться. */
export function createDay(r: Rng, last: string[] = []): Day {
  const recent = last.slice(-REMEMBER),
    { id, title, morning, beats } = r.pick(SCRIPTS.filter(s => !recent.includes(s.id)));
  return { id, title, morning, beats: beats(r).map((b): Beat => ({ ...b, at: b.at + r.int(-3, 3) })), own: r.pick(WORKS) };
}

// Сборка дня: короткие записи событий. at — минуты от полуночи, createDay ещё сдвинет их на ±3.
import type { Rng } from '../../../core/rng.ts';
import type { Beat, Call, Want } from '../../../types.ts';

export interface Script {
  id: string;
  title: string;
  morning: string;
  beats(r: Rng): Beat[];
}
/** Часы указаний: между ними 94–98 минут, посередине есть место ещё для двух-трёх событий. */
export const ORDER_AT = [560, 654, 750, 846, 944] as const;

export const order = (n: 1 | 2 | 3 | 4 | 5, no: string, from: string, text: string, short: string, need: Want): Beat => ({
  at: ORDER_AT[n - 1]!,
  type: 'directive',
  directive: { id: no, no: `Указание № ${no}`, from, text, short: `Пропустить: ${short}`, need },
});
/** Отмена: прежнее указание не действует, нового нет. */
export const cancel = (n: 1 | 2 | 3 | 4 | 5, no: string, from: string, text: string): Beat => ({
  at: ORDER_AT[n - 1]!,
  type: 'directive',
  directive: { id: no, no: `Указание № ${no}`, from, text, short: 'Указаний нет', need: null },
});
export const say = (at: number, text: string): Beat => ({ at, type: 'say', text });
export const slip = (at: number, no: string, title: string, text: string): Beat => ({ at, type: 'slip', slip: { no, title, text } });
export const call = (at: number, c: Call): Beat => ({ at, type: 'call', call: c });

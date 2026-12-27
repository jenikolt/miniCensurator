// Правила без сцены: приговор, исход, что положить во «Входящие».
import type { Rng } from '../core/rng.ts';
import { matches } from '../types.ts';
import type { ArchiveItem, Directive, Meta, Outcome, Shape, Verdict, Want } from '../types.ts';

export function verdictOf(marks: readonly Shape[]): Verdict | null {
  const pass = marks.some(s => s === 'pass'),
    reject = marks.some(s => s !== 'pass' && s !== 'approve');
  return pass && reject ? 'both' : pass ? 'passed' : reject ? 'rejected' : null;
}
export function outcomeOf(meta: Meta, verdict: Verdict, order: Directive | null): Outcome {
  const required = !!order?.need && matches(meta, order.need);
  if (verdict === 'both') return 'muddled';
  if (verdict === 'passed') return required ? 'obeyed' : 'smuggled';
  return required ? 'missed' : 'routine';
}

/** Архивных — не больше доли от всех принесённых; остальное сочиняет машина. */
export const ARCHIVE_SHARE = 0.3;
export type Order = { type: 'made'; want?: Want } | { type: 'archive'; item: ArchiveItem };

export class Supply {
  total = 0;
  archived = 0;
  wants: Want[] = [];
  private deck: ArchiveItem[];
  private rng: Rng;
  /** Сначала невиданные карточки, потом давно виденные. */
  constructor(items: readonly ArchiveItem[], seen: readonly string[], rng: Rng) {
    this.rng = rng;
    const fresh = rng.shuffle(items.filter(i => !seen.includes(i.id))),
      old = seen.map(id => items.find(i => i.id === id)).filter(i => !!i);
    this.deck = [...fresh, ...old];
  }
  /** Следующая пачка. Из архива — не больше одной вещи за визит. */
  next(n: number): Order[] {
    const out: Order[] = [];
    for (const want of this.wants.splice(0)) out.push({ type: 'made', want });
    let archive = false;
    while (out.length < n) {
      const share = (this.archived + 1) / (this.total + out.length + 1);
      if (!archive && this.deck.length && share <= ARCHIVE_SHARE) {
        archive = true;
        this.archived++;
        out.push({ type: 'archive', item: this.deck.shift()! });
      } else out.push({ type: 'made' });
    }
    this.total += out.length;
    return this.rng.shuffle(out);
  }
}

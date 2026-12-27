// Отклик на отправленный документ: кто и когда говорит. Сами слова — в reactions.ts.
import type { Rng } from '../../core/rng.ts';
import type { Meta, Outcome, Reaction, Stats } from '../../types.ts';
import * as T from './reactions.ts';
import { MACHINE } from './days/machine.ts';
import { NEPHEW } from './days/nephew.ts';

const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
/** Самовольные пропуски без своей работы: за неё не ругают. */
const own = (s: Stats) => (s.own === 'passed' ? 1 : 0);

/** Отклик на отправленный документ. null — промолчали. Уже сказанное помечается в flags («~…») и не повторяется. */
export function react(outcome: Outcome, meta: Meta, stats: Stats, r: Rng): Reaction | null {
  const { flags } = stats,
    alone = stats.outcomes.smuggled - own(stats);
  const fill = (s: string) => s.replace('{t}', cut(meta.title, 48)).replace('{a}', cut(meta.author, 40)).replace('{n}', String(alone));
  const once = (key: string): boolean => !flags.has(`~${key}`) && !!flags.add(`~${key}`);
  /** Случайный отклик из ещё не звучавших. */
  const fresh = (list: readonly Reaction[]): Reaction | null => {
    const key = (x: Reaction) => x.say ?? x.toast ?? x.slip?.text ?? '',
      rest = list.filter(x => !flags.has(`~${key(x)}`));
    if (!rest.length) return null;
    const x = r.pick(rest);
    flags.add(`~${key(x)}`);
    if (!x.slip) return x;
    return { slip: { no: x.slip.no, title: fill(x.slip.title), text: fill(x.slip.text) } };
  };
  const line = (text: string | undefined) => (text ? fresh([T.say(text)]) : null);

  if (meta.origin === 'own') return fresh(outcome === 'smuggled' ? T.OWN_PASSED : outcome === 'muddled' ? T.OWN_BOTH : T.OWN_BANNED);

  // герои дня: их судьбу помнит финал
  const banned = outcome === 'missed' || outcome === 'routine',
    passed = outcome === 'obeyed' || outcome === 'smuggled';
  if (meta.author === NEPHEW && (banned || passed)) {
    flags.add(banned ? 'nephew_banned' : 'nephew_passed');
    const x = banned ? fresh(T.NEPHEW_BANNED) : fresh([flags.has('nephew_promise') ? T.NEPHEW_BROKEN : T.NEPHEW_PASSED]);
    if (x) return x;
  }
  if (meta.author === MACHINE && (banned || passed)) {
    const x = fresh([banned ? T.MACHINE_BANNED : T.MACHINE_PASSED]);
    if (x) return x;
  }

  if (outcome === 'muddled') return fresh(T.MUDDLED);
  if (outcome === 'missed') return stats.outcomes.missed % 2 ? fresh(T.MISSED) : (fresh(T.MISSED_SLIPS) ?? fresh(T.MISSED));
  if (outcome === 'smuggled') {
    // подозрение растёт: реплика → бумажка → звонок → чем кончилось. Дальше привыкли
    if (alone >= 3 && once('ink')) return fresh(T.INK);
    if (alone >= 5 && once('gap')) return { call: T.GAP_CALL };
    if (alone >= 7 && once('after')) return fresh([flags.has('confessed') ? T.AFTER_CONFESS : T.AFTER_STAMP]);
    if (meta.origin === 'archive') return fresh(T.ARCHIVE_PASSED);
    if (alone > 7 && r.chance(0.5)) return null;
    const special = meta.kind === 'Картина' ? r.pick(T.SMUGGLED_ART) : T.SMUGGLED_GEN[meta.gen];
    return (r.chance(0.5) ? line(special) : null) ?? fresh(T.SMUGGLED);
  }
  if (outcome === 'obeyed') {
    if (r.chance(0.25)) return null;
    const tag = meta.tags.find(t => T.OBEYED_TAG[t]);
    return (r.chance(0.65) ? line(T.OBEYED_GEN[meta.gen] ?? (tag && T.OBEYED_TAG[tag])) : null) ?? fresh(T.OBEYED);
  }
  if (meta.origin === 'archive') return r.chance(0.5) ? fresh(T.ARCHIVE_BANNED) : null;
  if (stats.outcomes.routine >= 8 && stats.outcomes.routine === stats.done && once('rhythm')) return fresh([T.RHYTHM]);
  if (!r.chance(0.2)) return null;
  return (r.chance(0.6) ? line(meta.kind === 'Картина' ? T.ROUTINE_ART : T.ROUTINE_GEN[meta.gen]) : null) ?? fresh(T.ROUTINE);
}

// Сюжет дня: указания, звонки, реакции и финалы. Владелец — сценарист.
import type { Rng } from '../../core/rng.ts';
import type { Day, Ending, Meta, Outcome, Reaction, Stats } from '../../types.ts';

/** last — id прошлых дней, свежие в конце: не повторяться. */
export function createDay(_r: Rng, _last: string[] = []): Day {
  return {
    id: 'plain',
    title: 'Обычный день',
    morning: 'Доброе утро, Пал Палыч. Печать «Пропустить» прислали. С инструкцией не пользоваться.',
    beats: [
      { at: 550, type: 'directive', directive: { id: 'fence', no: 'Указание № 14-у', from: 'Товарищ Верхний', text: 'Пропустить один документ, где упомянут забор. Забор наш.', short: 'Пропустить: где есть забор', need: { tag: 'fence' } } },
    ],
    own: { title: 'Ей', kind: 'Стихотворение', body: 'Я вас любил.\nТеперь я в штате.', note: 'Нашли за шкафом. Почерк ваш.' },
  };
}
/** Отклик на отправленный документ. null — промолчали. */
export function react(outcome: Outcome, _meta: Meta, _stats: Stats, _r: Rng): Reaction | null {
  return outcome === 'missed' ? { slip: { no: 'Выговор', title: 'Указание не выполнено', text: 'Забор обиделся.' } } : null;
}
/** Конец дня в 18:00 (звонки после «Одобрено» заканчивают день сами). */
export function ending(_day: Day, _stats: Stats, _r: Rng): Ending {
  return { no: 'Акт о закрытии дня', title: 'Рабочий день окончен', text: 'Культура снова спасена от самой себя.' };
}

// Настоящие произведения, которые запрещали. Владелец — архивариус.
import type { ArchiveItem } from '../../types.ts';

export const ARCHIVE: ArchiveItem[] = [
  {
    id: 'veronese',
    face: { type: 'picture', id: 'veronese' },
    kind: 'Картина',
    title: 'Тайная вечеря',
    author: 'Паоло Веронезе',
    when: '1573, Венеция',
    region: 'europe',
    era: 'early',
    banned: 'Инквизиция вызвала художника на допрос: на священной трапезе обнаружились шуты, пьяные немцы, карлик и собака. Велено исправить за три месяца.',
    after: 'Веронезе исправил название. С тех пор это «Пир в доме Левия», и немцы на месте.',
    sources: [{ title: 'Gallerie dell’Accademia, Venezia', url: 'https://www.gallerieaccademia.it/' }],
  },
];

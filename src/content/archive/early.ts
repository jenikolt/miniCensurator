// Раннее Новое время: XVI–XVIII века.
import type { ArchiveItem } from '../../types.ts';

export const EARLY: ArchiveItem[] = [
  {
    id: 'lastjudgement',
    face: { type: 'picture', id: 'lastjudgement' },
    kind: 'Фреска',
    title: 'Страшный суд',
    author: 'Микеланджело Буонарроти',
    when: '1565, Рим',
    region: 'europe',
    era: 'early',
    banned:
      'Церковный собор осудил наготу в священных сценах. Через год после смерти Микеланджело его ученику и поклоннику Даниэле да Вольтерра поручили одеть святых прямо на стене Сикстинской капеллы.',
    after: 'Фреску знают все, а Даниэле остался в истории под прозвищем Брагеттоне: «штанописец».',
    quip: 'Замечание устранено. Штаны приобщены.',
    sources: [
      {
        title: 'JSTOR: Michelangelo’s Last Judgment, uncensored',
        url: 'https://about.jstor.org/blog/michelangelos-last-judgment-uncensored/',
      },
      { title: 'Wikipedia: The Last Judgment', url: 'https://en.wikipedia.org/wiki/The_Last_Judgment_(Michelangelo)' },
    ],
  },
  {
    id: 'veronese',
    face: { type: 'picture', id: 'veronese' },
    kind: 'Картина',
    title: 'Тайная вечеря',
    author: 'Паоло Веронезе',
    when: '1573, Венеция',
    region: 'europe',
    era: 'early',
    banned:
      'Инквизиция вызвала художника на допрос: на священной трапезе обнаружились шуты, карлики, собака и немцы с алебардами. Велено исправить за три месяца.',
    after: 'Веронезе исправил название. С тех пор это «Пир в доме Левия», и немцы на месте.',
    quip: 'Замечания учтены в заголовке.',
    sources: [
      {
        title: 'Протокол допроса Веронезе (UEN Pressbooks)',
        url: 'https://uen.pressbooks.pub/arth2720/chapter/transcript-of-the-trial-of-veronese/',
      },
      { title: 'Wikipedia: The Feast in the House of Levi', url: 'https://en.wikipedia.org/wiki/The_Feast_in_the_House_of_Levi' },
    ],
  },
  {
    id: 'spinoza',
    face: {
      type: 'titlepage',
      lines: [
        'книга вложена в обложку:',
        '',
        'F. HENRIQUEZ DE VILLACORTA',
        'OPERA CHIRURGICA OMNIA',
        '',
        'Полное собрание',
        'хирургических сочинений',
        '',
        'Амстердам, 1673',
      ],
      ornament: 'none',
    },
    kind: 'Хирургия',
    title: 'Богословско-политический трактат',
    author: 'Бенедикт Спиноза',
    when: '1674, Голландия',
    region: 'europe',
    era: 'early',
    banned:
      'Трактат о свободе мысли вышел без имени автора и с ложным городом на обложке. Когда запахло запретом, издатель переодел его в чужие титулы, в том числе хирургический. В 1674 году книгу запретил суд Голландии.',
    after: 'Трактат читают до сих пор, под настоящим именем. Библиотеки отдельно охотятся за экземплярами, прикинувшимися хирургией.',
    quip: 'По хирургической части возражений нет.',
    sources: [
      { title: 'The Spinoza Web: Opera Chirurgica Omnia', url: 'https://spinozaweb.org/works/9' },
      { title: 'University of Utah Library', url: 'https://openbook.lib.utah.edu/book-of-the-week-tractatus-theologico-politicus/' },
    ],
  },
  {
    id: 'encyclopedie',
    face: {
      type: 'titlepage',
      lines: [
        'ИЛИ ТОЛКОВЫЙ СЛОВАРЬ',
        'НАУК, ИСКУССТВ И РЕМЁСЕЛ',
        '',
        'составлен обществом литераторов',
        '',
        'статьи от «А» и далее',
        'с чертежами станков, мельниц',
        'и чулочной машины',
        '',
        'Париж, 1751',
      ],
      ornament: 'laurel',
    },
    kind: 'Справочное издание',
    title: 'Энциклопедия',
    author: "Дени Дидро и Жан Д'Аламбер",
    when: '1752 и 1759, Париж',
    region: 'europe',
    era: 'early',
    banned:
      'Издание запрещали дважды: подрывает королевскую власть и нравы. Надзирал за книгами Мальзерб, он же и предупредил Дидро, что скоро придут с обыском.',
    after:
      'Работу продолжили без шума и довели до конца: семнадцать томов текста и одиннадцать томов гравюр. Главный цензор числится среди спасителей.',
    quip: 'Обыск согласован с обыскиваемым.',
    sources: [
      { title: 'V&A Museum: The Encyclopédie', url: 'https://www.vam.ac.uk/articles/the-encyclop%C3%A9die' },
      { title: 'Wikipedia: Encyclopédie', url: 'https://en.wikipedia.org/wiki/Encyclop%C3%A9die' },
    ],
  },
  {
    id: 'catalogus',
    face: {
      type: 'titlepage',
      lines: [
        'CATALOGUS',
        'LIBRORUM PROHIBITORUM',
        '',
        'составлен цензурной комиссией,',
        'дабы никто не прочёл по ошибке',
        '',
        'авторы по алфавиту',
        '',
        'Вена',
      ],
      ornament: 'eagle',
    },
    kind: 'Служебный справочник',
    title: 'Каталог запрещённых книг',
    author: 'Венская цензурная комиссия',
    when: '1777, Вена',
    region: 'europe',
    era: 'early',
    banned:
      'Комиссия печатала список запрещённых книг, чтобы никто не продал их по ошибке. Список оказался увлекательным указателем, что почитать. В 1777 году каталог сам попал в число запрещённых.',
    after: 'Физик и остроумец Лихтенберг записал: первой книгой, которую стоило запретить, был бы каталог запрещённых книг.',
    quip: 'Инструкция засекречена от исполнителей.',
    sources: [
      {
        title: 'Deutsche Nationalbibliothek',
        url: 'https://mediengeschichte.dnb.de/DBSMZBN/Content/EN/Censorship/06-catalogus-librorum-prohibitorum-en.html',
      },
      { title: 'Neohelicon (Springer), 2023', url: 'https://link.springer.com/article/10.1007/s11059-023-00718-5' },
    ],
  },
  {
    id: 'caprichos',
    face: { type: 'picture', id: 'caprichos' },
    kind: 'Офорт',
    title: 'Сон разума рождает чудовищ',
    author: 'Франсиско Гойя',
    when: '1799, Мадрид',
    region: 'europe',
    era: 'early',
    banned:
      'Лист из серии «Капричос», восемьдесят офортов о глупости и предрассудках. Гойя снял серию с продажи, едва она поступила, и позднее писал другу, что на него донесли в инквизицию.',
    after: 'Доски художник подарил королю, а король назначил пенсию его сыну. Теперь этот лист знают и те, кто не слышал имени Гойи.',
    quip: 'Совы внесены в опись поголовно.',
    sources: [
      { title: 'National Gallery of Victoria', url: 'https://www.ngv.vic.gov.au/essay/goyas-caprichos/' },
      { title: 'Norton Simon Museum', url: 'https://nortonsimon.org/art/detail/M.1978.02.1.01-80.G' },
    ],
  },
];

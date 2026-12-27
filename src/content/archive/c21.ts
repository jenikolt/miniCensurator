// XXI век.
import type { ArchiveItem } from '../../types.ts';

export const C21: ArchiveItem[] = [
  {
    id: 'david',
    face: {
      type: 'print',
      lines: [
        'Выставка «Ренессанс во Флоренции»',
        'Национальный музей, Пекин',
        '',
        'мрамор, около 1530',
        '',
        'Юноша стоит, закинув руку',
        'за плечо. Одежды нет:',
        'автор не закончил',
      ],
      ornament: 'column',
    },
    kind: 'Скульптура (буклет выставки)',
    title: 'Давид-Аполлон',
    author: 'Микеланджело Буонарроти',
    when: '2012, Пекин',
    region: 'asia',
    era: 'c21',
    banned:
      'В выпуске новостей о выставке мраморному юноше закрыли причинное место мозаикой из квадратиков. Зрители заметили, что так он выглядит гораздо неприличнее.',
    after: 'Уже через три часа статую показали целиком. Сеть тем временем успела одеть в костюмы половину мирового искусства.',
    quip: 'Восемь квадратов сверх сметы.',
    sources: [
      {
        title: 'Italy Magazine',
        url: 'https://italymagazine.com/featured-story/michelangelos-david-apollo-causes-censorship-scandal-china',
      },
      { title: 'Kotaku', url: 'https://kotaku.com/chinese-tv-censors-davids-privates-then-it-uncensors-30784613' },
    ],
  },
  {
    id: 'houaiss',
    face: {
      type: 'print',
      lines: [
        'словарь (сущ., м. р.)',
        '',
        '1. Книга, где собраны слова.',
        '2. Книга, которая сообщает,',
        'как слова употребляют.',
        '3. Перен.: виноватый во всём,',
        'что люди говорят.',
      ],
      ornament: 'none',
    },
    kind: 'Словарь',
    title: 'Словарь Уайса',
    author: 'Антонио Уайс и коллеги',
    when: '2012, Бразилия',
    region: 'samerica',
    era: 'c21',
    banned:
      'Прокуратура потребовала изъять толковый словарь из продажи: в статье о цыганах приведены и бранные значения. Словарь честно помечал их как бранные, но из сетевой версии статья всё-таки пропала.',
    after: 'Суд отказал: словарь не ругается, а записывает, как ругаются люди. В 2019 году апелляция решение подтвердила.',
    quip: 'Слово «запретить» просим оставить.',
    sources: [
      {
        title: 'Consultor Jurídico, 2012',
        url: 'https://www.conjur.com.br/2012-fev-27/editoras-sao-processadas-significado-atribuido-ciganos-dicionario//?print=1',
      },
      { title: 'Wikipedia: Houaiss Dictionary', url: 'https://en.wikipedia.org/wiki/Houaiss_Dictionary_of_the_Portuguese_Language' },
    ],
  },
  {
    id: 'despacito',
    face: {
      type: 'telegram',
      lines: [
        'ЗАЯВКА НА ЭФИР',
        '',
        'ПЕРЕВОД: ПОМЕДЛЕННЕЕ',
        'ЯЗЫК: ИСПАНСКИЙ',
        'СМЫСЛ СЛОВ: НЕ ВЫЯСНЯЛИ',
        'ПРОСЛУШИВАНИЙ В МИРЕ: 4,6 МЛРД',
        '',
        'ПРОСИМ УКАЗАНИЙ',
      ],
      ornament: 'none',
    },
    kind: 'Песня',
    title: 'Despacito',
    author: 'Луис Фонси и Дэдди Янки',
    when: '2017, Малайзия',
    region: 'asia',
    era: 'c21',
    banned:
      'Песню уже объявили самой прослушиваемой в мире, когда на малайзийское гостелерадио пришли жалобы: кто-то перевёл слова. С государственных станций её сняли.',
    after: 'Частное радио и интернет запрет не затронул, и песню продолжали петь все, в том числе не зная ни слова.',
    quip: 'Пока не перевели, было прилично.',
    sources: [
      { title: 'CBS News', url: 'https://www.cbsnews.com/news/malaysia-bans-despacito-on-state-radio-and-tv' },
      { title: 'The Star (Малайзия)', url: 'https://www.thestar.com.my/news/nation/2017/07/19/rtm-takes-despacito-off-the-air' },
    ],
  },
  {
    id: 'willendorf',
    face: {
      type: 'print',
      lines: [
        'Музей естественной истории, Вена',
        'женская фигурка, известняк',
        '',
        'следы красной охры',
        'высота 11 сантиметров',
        'возраст около 30 000 лет',
        '',
        'Головной убор или причёска.',
        'Лица нет. Одежды нет.',
      ],
      ornament: 'none',
    },
    kind: 'Фотография экспоната',
    title: 'Венера Виллендорфская',
    author: 'мастер каменного века',
    when: '2018, Вена и Facebook',
    region: 'europe',
    era: 'c21',
    banned:
      'Соцсеть удалила фотографию фигурки каменного века как «опасно порнографическую». Музей ответил, что за всё время ни один посетитель на её наготу не жаловался.',
    after: 'Соцсеть извинилась: для статуй в правилах есть исключение. Ростом Венера одиннадцать сантиметров.',
    quip: 'Модель старше восемнадцати. На 30 000 лет.',
    sources: [
      { title: 'ORF Wien', url: 'https://wien.orf.at/v2/news/stories/2898400/' },
      {
        title: 'The Art Newspaper',
        url: 'https://www.theartnewspaper.com/2018/02/27/facebook-censors-30000-year-old-venus-of-willendorf-as-pornographic',
      },
    ],
  },
];

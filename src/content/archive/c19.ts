// XIX век.
import type { ArchiveItem } from '../../types.ts';

export const C19: ArchiveItem[] = [
  {
    id: 'utamaro',
    face: { type: 'picture', id: 'utamaro' },
    kind: 'Гравюра',
    title: 'Хидэёси любуется сакурой с пятью жёнами',
    author: 'Китагава Утамаро',
    when: '1804, Эдо, Япония',
    region: 'asia',
    era: 'c19',
    banned:
      'Рисовать полководца Хидэёси и его эпоху было запрещено: нынешняя династия отняла власть как раз у его наследников. За пикник двухсотлетней давности Утамаро провёл пятьдесят дней в ручных оковах.',
    after: 'Триптих висит в музеях по всему миру, а Утамаро считают одним из главных мастеров японской гравюры.',
    quip: 'Сакура к ответственности не привлекалась.',
    sources: [
      { title: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/37278' },
      { title: 'The British Museum', url: 'https://www.britishmuseum.org/collection/object/A_1909-0406-0-472-1-3' },
    ],
  },
  {
    id: 'map',
    face: { type: 'picture', id: 'map' },
    kind: 'Карта',
    title: 'Карта Японии',
    author: 'Ино Тадатака',
    when: '1828, Нагасаки, Япония',
    region: 'asia',
    era: 'c19',
    banned:
      'Карту, снятую шагами вдоль всего побережья, запрещалось показывать иностранцам. У врача Филиппа фон Зибольда нашли копию, начались обыски, и доктора выслали из страны.',
    after: 'Копию он всё-таки увёз и в 1840 году издал в Лейдене. Очертания Японии на европейских картах наконец стали похожи на Японию.',
    quip: 'Береговая линия признана секретной. Морю сообщить.',
    sources: [
      { title: 'Japan Search, National Diet Library', url: 'https://jpsearch.go.jp/en/gallery/ndl-1kKAm4QZoYtzWP' },
      { title: 'Wikipedia: Philipp Franz von Siebold', url: 'https://en.wikipedia.org/wiki/Philipp_Franz_von_Siebold' },
    ],
  },
  {
    id: 'hula',
    face: {
      type: 'manuscript',
      lines: [
        'танец с пением',
        '',
        'Руки рассказывают, ноги держат счёт.',
        'Ладонь волной: море.',
        'Пальцы дождём: дождь.',
        'Кисти у щеки: цветок.',
        '',
        'Без слов нельзя: это и есть слова.',
        'Историю семьи танцуют целиком,',
        'пропускать предков не принято.',
      ],
      ornament: 'palm',
    },
    kind: 'Танец',
    title: 'Хула',
    author: 'народ Гавайских островов',
    when: '1830, Гавайи',
    region: 'oceania',
    era: 'c19',
    banned:
      'Королева Каахуману приняла новую веру и запретила танцевать хулу на людях. Запрет соблюдали плохо, танцевали дома. Позже для выступлений ввели лицензии.',
    after: 'Полвека спустя король Калакауа вернул хулу ко двору. Главный фестиваль танца носит его прозвище: «Весёлый монарх».',
    quip: 'Движение бедром без лицензии.',
    sources: [
      { title: 'Images of Old Hawaii: указ Каахуману', url: 'https://imagesofoldhawaii.com/hula-how-the-missionaries-felt/' },
      { title: 'Wikipedia: Merrie Monarch Festival', url: 'https://en.wikipedia.org/wiki/Merrie_Monarch_Festival' },
    ],
  },
  {
    id: 'pear',
    face: { type: 'picture', id: 'pear' },
    kind: 'Карикатура',
    title: 'Груши',
    author: 'Шарль Филипон',
    when: '1831, Париж',
    region: 'europe',
    era: 'c19',
    banned:
      'Издателя судили за сходство карикатур с королём. Он в четыре приёма превратил короля в грушу и спросил, за какой из рисунков сажать. Суд выбрал: шесть месяцев и две тысячи франков.',
    after: 'Груша стала самым узнаваемым портретом Луи-Филиппа. Рисунок так прославился, что его то и дело приписывают Домье.',
    quip: 'Фрукты впредь сдавать на проверку.',
    sources: [
      { title: 'The Public Domain Review: Of Pears and Kings', url: 'https://publicdomainreview.org/essay/of-pears-and-kings/' },
      { title: 'Cabinet Magazine', url: 'https://cabinetmagazine.org/issues/17/archibald.php' },
    ],
  },
  {
    id: 'deadsouls',
    face: {
      type: 'titlepage',
      lines: ['ПОХОЖДЕНИЯ ЧИЧИКОВА,', 'или то же самое', '', 'поэма', '', 'Москва,', 'в Университетской типографии,', '1842'],
      ornament: 'troika',
    },
    kind: 'Поэма (в прозе)',
    title: 'Мёртвые души',
    author: 'Николай Гоголь',
    when: '1842, Москва и Петербург',
    region: 'russia',
    era: 'c19',
    banned:
      'Название смутило цензуру: душа ведь бессмертна. Рукопись застряла в Москве и прошла в Петербурге с новым заголовком и без повести о капитане Копейкине.',
    after: 'Обложку Гоголь нарисовал сам: «Похождения Чичикова» мелко, «Мёртвые души» крупно. Про похождения теперь мало кто помнит.',
    quip: 'Количество живых душ в тексте не указано.',
    sources: [
      {
        title: 'Википедия: Мёртвые души',
        url: 'https://ru.wikipedia.org/wiki/%D0%9C%D1%91%D1%80%D1%82%D0%B2%D1%8B%D0%B5_%D0%B4%D1%83%D1%88%D0%B8',
      },
      { title: 'Предисловие к изданию (Литрес)', url: 'https://litres.com/book/nikolai-gogol/mertvye-dushi-71397037/read/' },
    ],
  },
  {
    id: 'kuniyoshi',
    face: { type: 'picture', id: 'kuniyoshi' },
    kind: 'Гравюра',
    title: 'Каракули на стене кладовой',
    author: 'Утагава Куниёси',
    when: '1847, Эдо, Япония',
    region: 'asia',
    era: 'c19',
    banned:
      'Реформы запретили подписывать портреты актёров именами и ролями. Куниёси изобразил исцарапанную стену, где лица совершенно случайно похожи на звёзд театра, а посередине пляшет кот.',
    after: 'Два цензора поставили на листе печати «одобрено». Сейчас каракули хранятся в музеях Бруклина, Бостона и Висконсина.',
    quip: 'Кот опрошен. Имён не назвал.',
    sources: [
      { title: 'Brooklyn Museum', url: 'https://www.brooklynmuseum.org/objects/223083' },
      {
        title: 'RISD Museum',
        url: 'https://risdmuseum.org/art-design/collection/scribblings-storehouse-wall-hebaozangbinomutashu-nitakaragura-kabe-no',
      },
    ],
  },
  {
    id: 'kapital',
    face: {
      type: 'titlepage',
      lines: [
        'КРИТИКА ПОЛИТИЧЕСКОЙ ЭКОНОМИИ',
        '',
        'том первый',
        'ПРОЦЕСС ПРОИЗВОДСТВА КАПИТАЛА',
        '',
        'перевод с немецкого',
        'с таблицами и примечаниями',
        '',
        'С.-Петербург, 1872',
      ],
      ornament: 'none',
    },
    kind: 'Научный труд',
    title: 'Капитал',
    author: 'Карл Маркс',
    when: '1872, Петербург',
    region: 'russia',
    era: 'c19',
    banned:
      'Редкий случай: цензура прочла и пропустила. Сочинение признали строго научным, тяжёлым и малодоступным, такое мало кто осилит. Убрали только портрет автора.',
    after: 'Русский перевод стал первым из иностранных, и почти весь тираж разошёлся за год. Выяснилось, что кое-кто осилил.',
    quip: 'Вред от скуки не установлен.',
    sources: [
      {
        title: 'Википедия: Капитал (Маркс)',
        url: 'https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D0%BF%D0%B8%D1%82%D0%B0%D0%BB_(%D0%9C%D0%B0%D1%80%D0%BA%D1%81)',
      },
      { title: 'Сноб: Призрак в России', url: 'https://snob.ru/news/149550/' },
    ],
  },
];

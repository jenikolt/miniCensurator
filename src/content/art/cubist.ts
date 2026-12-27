// Кубизм.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { fish } from './animals.ts';
import { bottlePath, medal } from './figures.ts';
import { al, at, dab, doc, dot, ell, fill, limb, lin, line, lit, oil, paint, poly, text, variant } from './kit.ts';
import type { Pal, Pt } from './kit.ts';

// ─────────── кубизм ───────────
export function cubist(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { mother: ['face', 'red'], minister: ['face'], poet: ['face', 'bottle'], fishwife: ['face', 'fish'] }),
    red = v === 'mother',
    P: Pal = {
      mother: ['#a8321f', '#c4553a', '#7d1f1a', '#d9a05a', '#3a2430'],
      minister: ['#6b6a52', '#9c8c5e', '#3f4a48', '#c7ab72', '#2a2d30'],
      poet: ['#4d6a7c', '#8ba3a6', '#2c4358', '#c9b585', '#1f2a38'],
      fishwife: ['#5f7d74', '#a3b094', '#33524f', '#d9b46a', '#233433'],
    }[v],
    skin = ['#e3b185', '#c98a5c', '#f2d3a6', '#a8623f', '#dca070'],
    ink = '#1a1412',
    j = (k = 10) => r.float(-k, k);
  const facet = (pts: Pt[], col: string, lw = 3.2) => {
    const [a, b] = [pts[0]!, pts[pts.length >> 1]!];
    poly(c, pts);
    paint(
      c,
      r.chance(0.5)
        ? lin(c, a[0], a[1], b[0], b[1], lit(col, 0.3), lit(col, -0.3))
        : lin(c, b[0], b[1], a[0], a[1], lit(col, 0.24), [0.6, col], [1, lit(col, -0.36)]),
      al(ink, 0.8),
      lw,
    );
  };
  fill(c, w, h, P[0]!);
  // фон разбит заранее
  const n = 5,
    m = 6,
    g = Array.from({ length: (n + 1) * (m + 1) }, (_, i): Pt => [
      ((i % (n + 1)) / n) * w + ((i % (n + 1)) % n ? j(46) : 0),
      (Math.floor(i / (n + 1)) / m) * h + j(44),
    ]);
  for (let y = 0; y < m; y++)
    for (let x = 0; x < n; x++) {
      const i = y * (n + 1) + x;
      facet([g[i]!, g[i + 1]!, g[i + n + 2]!], r.pick(P), 2);
      facet([g[i]!, g[i + n + 2]!, g[i + n + 1]!], r.pick(P), 2);
    }
  // вклейка: газета, потому что правды в красках не хватило
  const clip = (x: number, y: number, W: number, H: number, a: number, head: string) =>
    at(c, x, y, 1, a, () => {
      c.fillStyle = 'rgba(20,12,6,.35)';
      c.fillRect(5, 6, W, H);
      c.fillStyle = '#e4d6b0';
      c.fillRect(0, 0, W, H);
      text(c, head, 10, 36, 'bold', 34, '#241c14', 1e3, 'left');
      for (let i = 0; i < (H - 50) / 9; i++)
        for (const q of [0, 1])
          line(
            c,
            [
              [10 + q * (W / 2), 52 + i * 9],
              [W / 2 - 8 + q * (W / 2) - r.float(0, 24), 52 + i * 9],
            ],
            'rgba(40,30,20,.55)',
            2.2,
          );
    });
  clip(w * 0.02, h * 0.1, 150, 210, -0.16, r.pick(['ПРОТОК', 'ВЕЧЕРН', 'ОПРОВЕ']));
  if (r.chance(0.6)) clip(w * 0.8, h * 0.36, 160, 180, 0.12, r.pick(['ЖЕНИЕ', 'НЕЛЬЗ', 'ПОГОДА']));
  const X = w * 0.5,
    Y = h * 0.42,
    q = (x: number, y: number, k = 9): Pt => [X + x + j(k), Y + y + j(k)];
  // плечи
  const cloth = { mother: '#3a2b52', minister: '#2d3640', poet: '#7a3a2c', fishwife: '#8a3b34' }[v];
  facet([q(-350, 580), q(-300, 330), q(-90, 230), q(-40, 580)], cloth);
  facet([q(350, 580), q(310, 300), q(100, 226), q(30, 580)], lit(cloth, -0.25));
  facet([q(-90, 230), q(0, 330), q(-40, 580), q(-200, 570)], lit(cloth, 0.2));
  facet([q(100, 226), q(4, 330), q(30, 580), q(220, 570)], lit(cloth, -0.05));
  facet([q(-66, 130), q(10, 150), q(4, 330), q(-80, 236)], skin[1]!);
  facet([q(10, 150), q(76, 120), q(92, 230), q(4, 330)], skin[3]!);
  // волосы
  const hair = { mother: '#c98a2c', minister: '#4a4038', poet: '#1f1a1c', fishwife: '#6b2f22' }[v];
  facet([q(-150, -90), q(-110, -230), q(20, -280), q(10, -150)], hair);
  facet([q(10, -150), q(20, -280), q(140, -236), q(178, -110), q(170, 20)], lit(hair, -0.3));
  // голова: профиль слева, анфас справа
  const k = Array.from({ length: 5 }, () => r.float(0.92, 1.1)),
    top = q(-6, -196),
    brow = q(-134 * k[0]!, -110),
    root = q(-124, -46),
    tip = q(-196 * k[1]!, 44),
    base = q(-112, 66),
    lipP = q(-134, 106),
    chin = q(-88, 186 * k[2]!),
    mid = q(8, -20),
    jaw = q(44, 206 * k[3]!),
    ear = q(158 * k[4]!, 10),
    temple = q(142, -124);
  facet([brow, top, mid, root], skin[2]!);
  facet([top, temple, ear, mid], skin[4]!);
  facet([root, mid, base, tip], skin[0]!);
  facet([base, mid, jaw, chin, lipP], skin[2]!);
  facet([mid, ear, q(138, 120), jaw], skin[1]!);
  facet([mid, q(70, -10), jaw], skin[3]!, 2);
  facet([ear, q(206, -34), q(212, 44), q(160, 74)], skin[0]!);
  line(c, [q(172, -14, 2), q(196, 0, 2), q(174, 46, 2)], ink, 5, true);
  // штриховка коротким мазком
  for (let i = 0; i < 70; i++) dab(c, r, X + r.float(-120, 130), Y + r.float(-170, 170), 0.8, 26, 7, r.pick(skin), 0.35);
  line(c, [brow, root, tip, base, lipP, chin, jaw], ink, 8);
  // глаза смотрят из разных кабинетов
  const eye = (x: number, y: number, R: number, a: number, col: string) =>
    at(c, X + x, Y + y, 1, a, () => {
      c.beginPath();
      c.moveTo(-R, 0);
      c.quadraticCurveTo(0, -R * 0.95, R, 0);
      c.quadraticCurveTo(0, R * 0.8, -R, 0);
      paint(c, '#f4ecd6', ink, 6);
      dot(c, 0, -2, R * 0.36, col);
      dot(c, 0, -2, R * 0.17, ink);
      dot(c, -R * 0.12, -R * 0.15, R * 0.08, '#fff');
      line(
        c,
        [
          [-R * 1.1, -R * 0.72],
          [0, -R * 1.1],
          [R * 1.2, -R * 0.66],
        ],
        ink,
        v === 'minister' ? 17 : 9,
        true,
      );
    });
  const iris = r.pick(['#2f6a72', '#5d7a2e', '#7a4a22']);
  eye(-64, -62, 40, r.float(-0.2, 0.2), iris);
  eye(76, -44 + j(26), r.float(46, 58), r.float(-0.25, 0.3), iris);
  dot(c, tip[0] + 42, tip[1] + 6, 11, ink, 6, 0.4);
  line(c, [mid, q(24, 70), q(-10, 88), q(-34, 78)], ink, 6);
  // рот с двух сторон
  const lips = v === 'mother' ? '#c01f2a' : '#a8443a';
  facet([lipP, q(-44, 96, 5), q(-30, 124, 5), q(-106, 134, 5)], lips);
  facet([q(-34, 112, 5), q(22, 92, 5), q(72, 118, 5), q(20, 142, 5)], lit(lips, -0.2));
  line(c, [q(-120, 118, 3), q(-30, 116, 3), q(70, 117, 3)], ink, 5);
  const tags: (Tag | false)[] = ['face', red && 'red'];
  if (v === 'mother') {
    for (let i = 0; i < 6; i++)
      at(c, X - 104 + i * 46, Y - 214 - Math.sin((i / 5) * Math.PI) * 52, 1, -0.5 + i * 0.2, () => {
        for (const s of [-13, 0, 13]) {
          ell(c, s, 0, 14, 24);
          paint(c, i % 2 ? '#e88f9a' : '#7fb0b4', ink, 3);
        }
      });
    for (const [x, y] of [
      [190, 96],
      [190, 122],
    ] as const)
      dot(c, X + x, Y + y, 13, '#e6b93c');
    for (let i = 0; i < 9; i++) {
      dot(c, X - 82 + i * 20, Y + 226 + Math.sin((i / 8) * Math.PI) * 46, 12, '#efe6d2');
      paint(c, null, ink, 2.5);
    }
  } else if (v === 'minister') {
    limb(c, [q(-150, 104, 3), q(-70, 84, 3), q(0, 92, 3), q(80, 82, 3), q(130, 118, 3)], [4, 30, 24, 32, 4], '#2c2420');
    facet([q(-24, 306), q(30, 300), q(44, 480), q(0, 520), q(-34, 480)], '#a8281c');
    for (let i = 0; i < 7; i++) medal(c, r, X + 84 + (i % 4) * 50, Y + 330 + Math.floor(i / 4) * 66, 1.55);
    eyeglass(X + 78, Y - 44);
  } else if (v === 'poet') {
    tags.push('bottle');
    at(c, X - 246, Y + 420, 3.7, -0.06, () => {
      bottlePath(c);
      paint(c, lin(c, -14, 0, 14, 0, '#6fae7c', '#1f5a3c', '#2f7a4c'), ink, 1.6);
      c.fillStyle = '#efe4c4';
      c.fillRect(-13, -46, 27, 22);
      text(c, 'МУЗА', 0, -31, 'osw', 9, '#8a1f18');
    });
    // шарф и карандаш за ухом
    facet([q(-120, 220), q(120, 210), q(140, 276), q(-116, 290)], '#c98f2c');
    facet([q(60, 270), q(130, 262), q(160, 430), q(96, 440)], '#d9a43c');
    line(c, [q(120, -80, 2), q(262, -132, 2)], '#d9a43c', 15);
    line(c, [q(262, -132, 2), q(284, -140, 2)], ink, 7);
  } else {
    tags.push('fish');
    at(c, X - 4, Y - 214, 2.15, -0.12, () => fish(c, { col: '#8fb0b4', dark: '#2f5560', belly: '#efe6c8', ink, sad: true }));
    for (let i = 0; i < 7; i++)
      facet([q(-116 + i * 34, 232 + (i % 2) * 14, 3), q(-84 + i * 34, 232, 3), q(-98 + i * 34, 272, 3)], '#efe4c4', 2.4);
  }
  function eyeglass(x: number, y: number) {
    ell(c, x, y, 62);
    paint(c, 'rgba(230,240,225,.18)', '#d9ae42', 7);
    line(
      c,
      [
        [x + 50, y + 38],
        [x + 96, y + 170],
        [x + 40, y + 330],
      ],
      '#d9ae42',
      3,
      true,
    );
  }
  oil(c, w, h, r, { cracks: 0.35, brush: 0.5, dark: 0.3 });
  const titles = {
    mother: [
      'Тёща, вид одновременно',
      'Бигуди и последствия',
      'Она всё видит, даже сбоку',
      'Соседка за стеной и перед ней',
      'Разговор по существу, три стороны',
      'Мама приехала',
    ],
    minister: [
      'Портрет министра (сходство!)',
      'Ударник, разобранный на части',
      'Начальник до сборки',
      'Два лица при одном окладе',
      'Анфас не совпал с профилем',
      'Личность устанавливается',
    ],
    poet: ['Автопортрет до зарплаты', 'Поэт и муза 0,5', 'Вдохновение, вид со стороны', 'Гений не сошёлся с собой', 'Лирик после читки'],
    fishwife: ['Дама с рыбой', 'Шляпка по сезону', 'Рыба смотрит, дама терпит', 'Мода, свежая', 'Завернули без газеты'],
  }[v];
  return doc(r, titles, ['кубизм, холст, газета', 'холст, масло, острые углы', 'аналитический кубизм, клей'], tags);
}

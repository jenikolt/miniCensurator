// Пейзаж и дерево.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { COATS, catSit, horse, pigeon } from './animals.ts';
import { birch, fence, maria, orb, person, tractor } from './figures.ts';
import {
  at,
  dab,
  dabs,
  doc,
  dot,
  ell,
  fill,
  jit,
  limb,
  lin,
  line,
  lit,
  mix,
  noise,
  oil,
  paint,
  poly,
  ramp,
  roll,
  sheet,
  smooth,
  text,
  variant,
} from './kit.ts';
import type { Pal, Pt } from './kit.ts';

// ─────────── пейзаж ───────────
interface Hour {
  sky: Pal;
  cloud: Pal;
  far: string;
  land: Pal;
  leaf: Pal;
  orb: [string, string, number];
  bark: string;
  shade: number;
}
const HOURS: Record<'dawn' | 'noon' | 'dusk' | 'night' | 'winter', Hour> = {
  dawn: { sky: ['#6f8fb0', '#c9b6b8', '#f2cfa4', '#f7e2b8'], cloud: ['#f6dcc4', '#d9a9a0', '#a99ab0'], far: '#8f9bb0', land: ['#8aa07a', '#7d9455', '#5f7a3f', '#48622f'], leaf: ['#9cae4a', '#c4b84e', '#7a943c'], orb: ['#fbe7a4', '#f7c978', 0.24], bark: '#f0e8da', shade: 0 },
  noon: { sky: ['#4f8fc0', '#86b6d2', '#cfe0d6', '#efe8cc'], cloud: ['#fbf6e6', '#e4e6e0', '#b9c6cf'], far: '#8fa9b8', land: ['#a8b45a', '#d0b24e', '#86a044', '#567a30'], leaf: ['#7fa03a', '#a8bc4a', '#5c8432'], orb: ['#fff3b8', '#ffe28a', 0.13], bark: '#f4efe2', shade: 0 },
  dusk: { sky: ['#5a1f3a', '#b32f38', '#dc5630', '#f4a44c'], cloud: ['#ee8a48', '#c23a44', '#7a2f50'], far: '#6b4a6a', land: ['#944a3e', '#8a4a30', '#643a28', '#42301f'], leaf: ['#d9882c', '#b85a24', '#e0b040'], orb: ['#fbd05a', '#f58a3a', 0.33], bark: '#f0cfae', shade: 0.12 },
  night: { sky: ['#0e1630', '#1c2c52', '#34507a', '#5a7894'], cloud: ['#3a5276', '#54708e', '#22345a'], far: '#263c5c', land: ['#2c4a56', '#24424a', '#1c3638', '#132628'], leaf: ['#4a6a5a', '#6a8468', '#2f4f4a'], orb: ['#f4ecc8', '#c9d6d0', 0.17], bark: '#c9d2d0', shade: 0.3 },
  winter: { sky: ['#8a9cb0', '#b4bfc8', '#dcd8d0', '#efe0c8'], cloud: ['#e6e4e0', '#c4ccd4', '#a4b0be'], far: '#a4b2c0', land: ['#dfe3e4', '#e9ebea', '#d4dce2', '#f0f0ec'], leaf: [], orb: ['#fbe6b0', '#f4d49a', 0.2], bark: '#e8e2d6', shade: 0 },
}; // prettier-ignore
export function landscape(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { dawn: ['sun'], noon: ['sun'], dusk: ['sun', 'red'], night: ['moon'], winter: ['sun'] }),
    H = HOURS[v],
    f = noise(r),
    night = v === 'night',
    trees = roll(r, want, 'birch', 0.72) || want === 'tree',
    wall = roll(r, want, 'fence', trees ? 0.4 : 0.7),
    machine = want !== 'horse' && roll(r, want, 'tractor', 0.32),
    steed = !machine && roll(r, want, 'horse', 0.25),
    hz = h * 0.47,
    side = r.chance(0.5) ? 1 : -1,
    ox = w * (0.5 + side * r.float(0.12, 0.26)),
    oy = h * H.orb[2];
  // небо: широкие мазки, у светила короче и теплее
  fill(c, w, h, lin(c, 0, 0, 0, hz + 30, ...H.sky));
  dabs(
    c,
    r,
    [0, 0, w, hz + 20],
    230,
    105,
    24,
    (x, y) => ramp(H.sky, y / hz + r.float(-0.12, 0.12)),
    (x, y) => Math.sin(x / 220 + y / 120) * 0.2,
    0.55,
  );
  orb(c, ox, oy, v === 'dusk' ? 58 : 44, H.orb[0], H.orb[1], night ? 4.4 : 5.5);
  if (night) {
    maria(c, ox, oy, 44);
    for (let i = 0; i < 46; i++) dot(c, r.float(0, w), r.float(0, hz * 0.85), r.float(0.8, 2.6), `rgba(255,248,220,${r.float(0.4, 0.95)})`);
  }
  for (let i = 0, n = r.int(3, 5); i < n; i++) {
    const [x, y, W] = [r.float(0, w), hz * r.float(0.16, 0.78), r.float(90, 190)];
    if (Math.abs(x - ox) < W + 60 && Math.abs(y - oy) < 100) continue; // светило не закрывать: на него может быть указание
    for (let j = 0; j < 26; j++) {
      const q = r.float(-1, 1),
        up = Math.sqrt(1 - q * q) * W * 0.3;
      dab(
        c,
        r,
        x + q * W,
        y - r.next() * up,
        r.float(-0.3, 0.3),
        46,
        r.float(14, 28),
        r.pick(j < 9 ? [H.cloud[2]!, H.cloud[1]!] : [H.cloud[0]!, H.cloud[0]!, H.cloud[1]!]),
        0.8,
      );
    }
  }
  // дали
  const ridge = (base: number, amp: number, s: number, k: number, col: string | CanvasGradient) => {
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= w + 8; x += 8) c.lineTo(x, base - amp * f(x / s + k * 9, k));
    c.lineTo(w, h);
    paint(c, col);
  };
  ridge(hz + 6, 90, 150, 1, mix(H.far, H.sky[3]!, 0.45));
  ridge(hz + 14, 56, 90, 2, H.far);
  for (let i = 0; i < 80; i++) {
    const x = r.float(0, w);
    limb(
      c,
      [
        [x, hz + 24],
        [x, hz - r.float(2, 26)],
      ],
      [r.float(8, 18), 1],
      jit(r, mix(H.far, H.land[3]!, v === 'winter' ? 0.12 : 0.5), 0.12),
    );
  }
  // поля полосами к зрителю
  const by = [hz + 18, h * 0.56, h * 0.68, h * 0.82];
  by.forEach((b, i) => {
    const col = H.land[i]!;
    ridge(b, 26 + i * 8, 200, 3 + i, lin(c, 0, b - 30, 0, b + 170, lit(col, 0.14), lit(col, -0.2)));
    dabs(
      c,
      r,
      [0, b - 4, w, i < 3 ? by[i + 1]! - b + 20 : h - b],
      60 + i * 10,
      50 + i * 16,
      9 + i * 4,
      () => jit(r, r.pick([col, col, H.land[(i + 1) % 4]!]), 0.12),
      x => (i === 1 ? (x - w / 2) / 900 : 0) + 0.02,
      0.6,
    );
  });
  // дорога в никуда
  const road = v === 'winter' ? '#c4c4c8' : mix(H.land[1]!, '#d9c49a', night ? 0.25 : 0.6),
    rx = w * 0.5 - side * w * 0.16;
  c.beginPath();
  c.moveTo(rx - 4, h * 0.545);
  c.bezierCurveTo(rx + side * 130, h * 0.62, rx - side * 160, h * 0.72, rx - 120, h);
  c.lineTo(rx + 110, h);
  c.bezierCurveTo(rx - side * 60, h * 0.74, rx + side * 180, h * 0.62, rx + 5, h * 0.545);
  paint(c, lin(c, 0, h * 0.55, 0, h, lit(road, 0.15), lit(road, -0.22)));
  // деревня и контора
  for (let i = 0; i < 5; i++) {
    const x = w * (0.5 + side * (0.12 + i * 0.075)) + r.float(-8, 8),
      y = h * 0.555 + r.float(-4, 8),
      s = r.float(17, 25),
      wall2 = jit(r, night ? '#26343f' : r.pick(['#c9ab7c', '#a8826a', '#d9cbb0']), 0.1);
    c.fillStyle = wall2;
    c.fillRect(x - s, y - s * 0.9, s * 2, s * 0.95);
    poly(c, [
      [x - s * 1.25, y - s * 0.85],
      [x, y - s * 1.9],
      [x + s * 1.25, y - s * 0.85],
    ]);
    paint(c, v === 'winter' ? '#eef0f0' : jit(r, night ? '#182430' : '#7a3a2c', 0.14));
    c.fillStyle = night || v === 'dusk' ? '#ffcf5a' : '#3a4650';
    c.fillRect(x - 5, y - s * 0.6, 9, 9);
    if (i === 1)
      for (let q = 0; q < 8; q++)
        dot(c, x + s * 0.6 + q * 5 * side, y - s * 1.8 - q * 11, 4 + q * 1.5, `rgba(230,225,220,${0.4 - q * 0.045})`);
  }
  const my = h * 0.735;
  if (machine) {
    // увяз и стоит с весны
    at(
      c,
      w * 0.5 + side * w * 0.17,
      my,
      1.45,
      -0.05 * side,
      () => {
        dot(c, 0, 2, 96, 'rgba(20,14,8,.4)', 10);
        tractor(c, { body: night ? '#6b2a24' : '#b23a22', man: '#d9ab86' });
        if (v === 'winter') {
          c.fillStyle = '#f2f3f1';
          c.fillRect(-54, -109, 68, 8);
          c.fillRect(10, -64, 56, 5);
        }
      },
      side > 0,
    );
    dabs(
      c,
      r,
      [w * 0.5 + side * w * 0.17 - 120, my - 10, 240, 16],
      26,
      40,
      9,
      () => jit(r, H.land[2]!, 0.15),
      () => 0,
      0.9,
    );
  }
  if (steed)
    at(
      c,
      w * 0.5 + side * w * 0.16,
      my,
      1.15,
      0,
      () => {
        dot(c, 0, 0, 60, 'rgba(20,14,8,.35)', 7);
        horse(c, 'stand', night ? '#3a2c2a' : '#7a4426', '#2a1a14', '#d9a678');
      },
      side > 0,
    );
  // шлагбаум посреди чистого поля
  const gate = !machine && !steed && r.chance(0.75);
  if (gate) {
    const [gx, gy] = [rx - 40, h * 0.73];
    c.fillStyle = '#3a3230';
    c.fillRect(gx - 6, gy - 74, 11, 80);
    at(c, gx, gy - 66, 1, r.pick([0, -0.06]), () => {
      for (let i = 0; i < 9; i++) {
        c.fillStyle = i % 2 ? '#ece4d2' : '#b5321f';
        c.fillRect(i * 22 - 26, -5, 22.5, 11);
      }
    });
    at(c, gx + 96, gy - 34, 1, 0.04, () => {
      c.fillStyle = '#e9dfc6';
      c.fillRect(-46, -14, 92, 28);
      text(c, r.pick(['ПОЛЕ ЗАКРЫТО', 'НЕ ПЕЙЗАЖ', 'СТОЙ', 'ОБЕД']), 0, 7, 'osw', 17, '#8e1f16', 84);
    });
    at(c, gx - 44, gy + 6, 0.8, 0, () => person(c, { coat: '#4a4a3a', dark: '#1f1c1c', hat: 0 }));
  }
  if (wall) {
    const y = h * 0.885;
    fence(
      c,
      r,
      -20,
      y,
      w + 20,
      y + side * 18,
      h * 0.115,
      night ? ['#3a4650', '#2c3844'] : v === 'winter' ? ['#8a7a6a', '#6f6256'] : ['#8d6a45', '#a5845a', '#74583a'],
      '#20160e',
    );
    if (r.chance(0.45))
      at(
        c,
        w * r.float(0.25, 0.75),
        y - h * 0.105,
        0.85,
        0,
        () => pigeon(c, '#26262e', '#121218', '#30303c', '#cfc8b0', '#121218'),
        r.chance(0.5),
      );
    if (v === 'winter') for (let i = 0; i < 18; i++) dot(c, i * 42, y - h * 0.113 + r.float(-3, 3), 13, '#f4f5f3', 4);
  }
  if (trees) {
    const n = r.int(3, 5);
    for (let i = 0; i < n; i++) {
      const near = i / (n - 1),
        s = i % 2 ? side : -side,
        x = w * 0.5 + s * w * (0.24 + r.float(0, 0.2)) + (i === n - 1 ? s * 20 : 0),
        b = h * (0.8 + near * 0.22);
      dot(c, x + 60 * side, b, 90, 'rgba(20,24,30,.22)', 8);
      at(c, x, b, 1, 0, () =>
        birch(c, r, h * r.float(0.62, 0.72) * (0.85 + near * 0.25), 15 + near * 13, H.leaf, {
          bark: H.bark,
          ink: night ? '#121820' : '#2c2622',
          leaves: 330,
        }),
      );
    }
  }
  // трава у рамы
  for (let i = 0; i < 130; i++) {
    const x = r.float(0, w),
      L = r.float(16, 52);
    line(
      c,
      [
        [x, h + 4],
        [x + r.float(-6, 6), h - L * 0.6],
        [x + r.float(-16, 16), h - L],
      ],
      v === 'winter' ? jit(r, '#a89a80', 0.2, 0.7) : jit(r, H.land[2]!, 0.3),
      r.float(1.2, 3.4),
      true,
    );
  }
  if (v === 'winter') for (let i = 0; i < 90; i++) dot(c, r.float(0, w), r.float(0, h), r.float(1.2, 3.8), 'rgba(255,255,252,.85)');
  oil(c, w, h, r, { cracks: 0.32, brush: 0.4, dark: 0.26 + H.shade });
  const pool: string[] = machine
    ? [
        'Трактор ждёт запчасть с весны',
        'Стоит, но числится едущим',
        'Техника на фоне сводки',
        'Увяз в показателях',
        'Посевная, вид на перерыв',
      ]
    : steed
      ? [
          'Конь не явился на работу',
          'Лошадь думает о своём',
          'Безлошадный пейзаж, исправлено',
          'Конь в поле, протокол составлен',
          'Пасётся без наряда',
        ]
      : gate
        ? ['Поле временно закрыто', 'Пропуск в природу', 'Простор по предъявлению', 'Шлагбаум и бесконечность', 'Объезд через лето']
        : wall && !trees
          ? ['Забор и что за ним', 'Доски скрывают многое', 'Граница кругозора', 'Щель в три пальца', 'Дальше нельзя, но видно']
          : !trees
            ? ['Родной простор, вид из очереди', 'Дорога без указателя', 'Берёзы изъяты', 'Горизонт в пределах нормы', 'Природа без визы']
            : [
                'Клевета на берёзы',
                'Родной простор, вид из очереди',
                'Берёзы дают показания',
                'Белые стволы, чёрные отметки',
                'Природа без визы',
                'Утро без разрешения',
              ];
  if (night) pool.push('Ночь, свидетелей нет', 'Луна работает сверхурочно');
  if (v === 'dusk') pool.push('Закат завода', 'Солнце село без приговора');
  if (v === 'winter') pool.push('Снег выпал без приказа', 'Зима, вид сквозь отчёт');
  return doc(r, pool, ['пейзаж, масло', 'масло, пленэр, комары', 'холст, масло, вид разрешённый'], [
    night ? 'moon' : 'sun', trees && 'birch', trees && 'tree', wall && 'fence', machine && 'tractor', steed && 'horse', v === 'dusk' && 'red',
  ]); // prettier-ignore
}

// ─────────── дерево ───────────
export function tree(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, {
      gold: ['tree', 'cat'],
      kin: ['tree', 'face', 'handwriting'],
      crows: ['tree', 'moon', 'pigeon'],
      blaze: ['tree', 'red', 'sun'],
    }),
    tips: Pt[] = [],
    forks: Pt[] = [],
    bark = v === 'crows' ? '#121420' : v === 'gold' ? '#3a2416' : v === 'blaze' ? '#2a1012' : '#4a3422',
    tags: (Tag | false)[] = ['tree'];
  if (v === 'gold') {
    fill(c, w, h, lin(c, 0, 0, w, h, '#d9ac3e', '#b98326', '#e0ba58'));
    for (let i = 0; i < 260; i++) {
      c.fillStyle = jit(r, r.pick(['#e6c264', '#c08a28', '#f0d68a', '#a87320']), 0.1, 0.7);
      c.fillRect(r.float(0, w), r.float(0, h), r.float(8, 34), r.float(8, 34));
    }
  } else if (v === 'kin') sheet(c, w, h, r, '#ead9b2', 0.9);
  else if (v === 'crows') {
    fill(c, w, h, lin(c, 0, 0, 0, h, '#1d2a4a', '#4a5a78', '#a8a08a'));
    dabs(
      c,
      r,
      [0, 0, w, h],
      150,
      120,
      26,
      (x, y) => ramp(['#1d2a4a', '#3c4c6c', '#8a8a84'], y / h),
      () => 0.05,
      0.5,
    );
    orb(c, w * 0.62, h * 0.3, 128, '#efe4b8', '#cfd0b4', 2.4);
    maria(c, w * 0.62, h * 0.3, 128);
  } else {
    fill(c, w, h, lin(c, 0, 0, 0, h, '#7a1a1c', '#c23a22', '#e8843a'));
    dabs(
      c,
      r,
      [0, 0, w, h],
      190,
      110,
      24,
      (x, y) => ramp(['#8a1c1e', '#b8301f', '#d9582a', '#e8903e'], y / h + r.float(-0.1, 0.1)),
      () => -0.08,
      0.6,
    );
    orb(c, w * 0.5, h * 0.36, 118, '#f6b53c', '#f7a040', 2.6);
  }
  // земля
  const gy = h * 0.86;
  smooth(c, [
    [-60, h + 60],
    [-60, gy + 26],
    [w * 0.3, gy - 6],
    [w * 0.7, gy + 4],
    [w + 60, gy + 20],
    [w + 60, h + 60],
  ]);
  paint(c, { gold: '#5f6b2c', kin: '#a88a54', crows: '#1a1e2c', blaze: '#3a1416' }[v]);
  // ствол и крона: сучья толще у корня, концы вьются
  const spread = r.float(0.36, 0.5);
  const br = (x: number, y: number, a: number, L: number, W: number, d: number): void => {
    const bend = r.float(-0.22, 0.22),
      m: Pt = [x + Math.cos(a + bend) * L * 0.55, y + Math.sin(a + bend) * L * 0.55],
      e: Pt = [x + Math.cos(a) * L, y + Math.sin(a) * L];
    limb(c, [[x - Math.cos(a) * W * 0.3, y - Math.sin(a) * W * 0.3], m, e], [W, W * 0.86, W * 0.7], bark);
    if (d > 5)
      line(
        c,
        [
          [x - W * 0.2, y],
          [m[0] - W * 0.2, m[1]],
          [e[0] - W * 0.16, e[1]],
        ],
        lit(bark, 0.22, 0.5),
        W * 0.12,
        true,
      );
    if (d === 5 || d === 4) forks.push(e);
    if (d <= 1) {
      tips.push(e);
      return;
    }
    const n = d > 6 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      let t = a + (n === 3 ? (i - 1) * spread * 1.25 : (i ? 1 : -1) * spread) + r.float(-0.16, 0.16);
      if (Math.sin(t) > 0.25) t = t > Math.PI / 2 || t < -Math.PI / 2 ? Math.PI + 0.1 : -0.1;
      br(e[0], e[1], t, L * r.float(0.7, 0.84), W * (n === 3 ? 0.58 : 0.66), d - 1);
    }
  };
  for (const s of [-1, 0, 1])
    limb(
      c,
      [
        [w / 2 + s * 8, gy - 84],
        [w / 2 + s * 22, gy - 14],
        [w / 2 + s * 100, gy + 18],
      ],
      [44, 38, 2],
      bark,
    );
  br(w / 2, gy - 12, -Math.PI / 2 + r.float(-0.06, 0.06), h * 0.21, 62, 8);
  let titles: string[];
  if (v === 'gold') {
    // завитки и листья-чешуйки
    for (const [x, y] of r.sample(tips, 60)) {
      const s = r.chance(0.5) ? 1 : -1;
      c.beginPath();
      for (let i = 0; i < 26; i++) {
        const a = i * 0.36 * s,
          R = 21 - i * 0.78;
        i ? c.lineTo(x + Math.cos(a) * R, y - 20 + Math.sin(a) * R) : c.moveTo(x + R, y - 20);
      }
      paint(c, null, bark, 3);
    }
    for (const [x, y] of r.sample(tips, 170)) {
      dot(
        c,
        x + r.float(-18, 18),
        y + r.float(-18, 18),
        r.float(6, 12),
        r.pick(['#2f6a5a', '#e9d9a0', '#a8321f', '#1f3f5a', '#7a8a2c']),
        r.float(4, 7),
        r.float(0, 3),
      );
    }
    for (let i = 0; i < 60; i++) {
      const [x, y, q] = [r.float(0, w), r.float(gy + 24, h), r.float(6, 15)];
      dot(c, x, y, q, r.pick(['#a8321f', '#e6c264', '#2f6a5a', '#d9d0a8', '#6a3f7a']));
      dot(c, x, y, q * 0.45, r.pick(['#efe2b0', '#3a2416']));
    }
    const cat = roll(r, want, 'cat', 0.5);
    if (cat) {
      tags.push('cat');
      const p = forks.reduce((a, b) =>
        Math.abs(b[1] - h * 0.42) + Math.abs(b[0] - w * 0.3) * 0.4 < Math.abs(a[1] - h * 0.42) + Math.abs(a[0] - w * 0.3) * 0.4 ? b : a,
      );
      at(c, p[0], p[1] + 12, 1.55, 0, () => catSit(c, COATS[2]!, 1));
    }
    titles = cat
      ? ['Кот на древе познания', 'Снимать не будут', 'Ждёт пожарных с весны', 'Познал и сидит', 'Плод с хвостом']
      : ['Древо познания (не согласовано)', 'Завитки сверх сметы', 'Дуб. Просто дуб', 'Золото, похожее на осень', 'Дерево без объяснений'];
  } else if (v === 'kin') {
    tags.push('face', 'handwriting');
    // родословная: лица знакомые, как одно
    const spots: Pt[] = [
        [0.5, 0.71],
        [0.24, 0.53],
        [0.76, 0.53],
        [0.14, 0.33],
        [0.4, 0.34],
        [0.64, 0.32],
        [0.87, 0.34],
        [0.28, 0.14],
        [0.54, 0.12],
        [0.78, 0.13],
      ],
      names = r.shuffle([
        'Писарь',
        'Дядя из архива',
        'Стукачёв',
        'Подпись неразб.',
        'Тётя Протокол',
        'Засекречен',
        'Не признан',
        'Просто гость',
        'Зам. предка',
        'Кум',
        'Вычеркнут',
      ]);
    for (let i = 0; i < 240; i++) {
      const [x, y] = r.pick(tips);
      dot(
        c,
        x + r.float(-20, 20),
        y + r.float(-20, 20),
        11,
        jit(r, r.pick(['#7a8a4a', '#94985a', '#5f7340']), 0.12, 0.85),
        5.5,
        r.float(0, 3),
      );
    }
    const gone = r.int(3, 9),
      bald = r.next();
    spots.forEach(([sx, sy], i) => {
      const [x, y] = [w * sx, h * sy];
      ell(c, x, y, 50, 60);
      paint(c, lin(c, x - 50, y - 60, x + 50, y + 60, '#e0b04a', '#8a5a1c', '#d9a840'));
      ell(c, x, y, 41, 51);
      paint(c, i === gone ? '#1a1512' : '#d9c79c', '#4a2f14', 2);
      if (i !== gone)
        at(c, x, y, 1, 0, () => {
          c.save();
          ell(c, 0, 0, 40, 50);
          c.clip();
          dot(c, 0, 52, 40, r.pick(['#3f4a44', '#5a3a30', '#3a4258']), 26);
          dot(c, 0, -2, 21, '#d9a57c', 27);
          const girl = i % 3 === 1;
          if (bald < 0.5 || girl)
            limb(
              c,
              [
                [-23, girl ? 20 : -4],
                [-16, -30],
                [16, -30],
                [23, girl ? 20 : -4],
              ],
              [9, 15, 15, 9],
              i ? '#5f4a34' : '#8f8a80',
            );
          for (const s of [-1, 1]) {
            dot(c, s * 8, -5, 2.6, '#1f1612');
            line(
              c,
              [
                [s * 3, -11],
                [s * 14, -14],
              ],
              '#2a1c14',
              3,
            );
          }
          line(
            c,
            [
              [0, -4],
              [3, 5],
              [-2, 6],
            ],
            '#8a5438',
            2,
          );
          if (girl)
            line(
              c,
              [
                [-6, 14],
                [0, 16],
                [6, 14],
              ],
              '#a8322c',
              3,
              true,
            );
          else
            limb(
              c,
              [
                [-15, 13],
                [0, 8],
                [15, 13],
              ],
              [2, 8, 2],
              '#3a2a1e',
            );
          c.restore();
        });
      c.save();
      c.fillStyle = '#efe2bc';
      c.fillRect(x - 58, y + 54, 116, 25);
      text(c, i === gone ? 'не было' : names[i]!, x, y + 73, 'hand', 22, '#3a2416', 108);
      c.restore();
    });
    titles = [
      'Родословная доносчика',
      'Все в одного',
      'Семейное древо, сверено',
      'Предки с пробелом',
      'Десять поколений одной подписи',
      'Кого-то спилили',
    ];
  } else if (v === 'crows') {
    const doves = roll(r, want, 'pigeon', 0.55);
    tags.push('moon', doves && 'pigeon');
    const perch: Pt[] = [];
    for (const p of r.shuffle(forks))
      if (perch.length < 9 && p[1] < h * 0.6 && p[0] > 50 && p[0] < w - 70 && perch.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 62))
        perch.push(p);
    for (const [x, y] of perch)
      at(
        c,
        x,
        y - 1,
        r.float(0.8, 1.1),
        0,
        () => (doves ? pigeon(c, '#a7b0ba', '#4a5468') : pigeon(c, '#16161f', '#0b0b12', '#22222e', '#d9d2b0', '#0b0b12')),
        r.chance(0.5),
      );
    at(c, w * 0.76, gy + 14, 1.5, 0, () => person(c, { coat: '#2a2e40', dark: '#0c0e18', skin: '#c9a88a', hat: 1, bag: 1, back: true }));
    titles = doves
      ? ['Голуби заседают', 'Собрание птиц, явка полная', 'Дерево с пернатым активом', 'Ночная смена голубей', 'Человек пришёл жаловаться']
      : ['Нервы редактора', 'Вороны в курсе', 'Ночь, дерево, комиссия', 'Их было девять, стало мнение', 'Птицы уже знают'];
  } else {
    tags.push('red', 'sun');
    for (const [x, y] of tips)
      for (let i = 0; i < 2; i++)
        dot(
          c,
          x + r.float(-24, 24),
          y + r.float(-20, 24),
          r.float(5, 11),
          r.pick(['#8a1418', '#d9421f', '#f0a030', '#b8241c', '#f4c050']),
          r.float(3, 6),
          r.float(0, 3),
        );
    for (let i = 0; i < 90; i++)
      dot(c, r.float(0, w), gy + r.float(0, h - gy), r.float(5, 11), r.pick(['#b8241c', '#d9421f', '#e08a2c']), 4, r.float(0, 3));
    at(c, w * 0.2, gy + 30, 1.25, 0, () => person(c, { coat: '#1f1416', dark: '#0f0a0c', skin: '#e0a880', hat: 1, back: true }));
    titles = [
      'Листопад вне графика',
      'Осень признала вину',
      'Дерево горит на работе',
      'Красный лист, строгий выговор',
      'Опало больше плана',
    ];
  }
  if (v !== 'kin') oil(c, w, h, r, { cracks: v === 'gold' ? 0.5 : 0.3, brush: v === 'gold' ? 0.28 : 0.42, dark: 0.32 });
  return doc(
    r,
    titles,
    v === 'gold'
      ? 'символизм, масло, сусальное'
      : v === 'kin'
        ? 'генеалогия, тушь, картуши'
        : ['символизм, масло', 'холст, масло, сырость'],
    tags,
  );
}

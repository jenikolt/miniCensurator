// Генераторы картин. Каждый — отдельный алгоритм: (ctx, w, h, rng) → {title, medium}.
import type { Rng } from '../../core/rng.ts';
import type { ArtGen, Ctx, Tag } from '../../types.ts';

const TAU = Math.PI * 2;
const PAL = [
  ['#e9dcc0', '#c3272b', '#1d1b1a', '#e0a526', '#2c5b7d'],
  ['#f0e6d2', '#d1495b', '#00798c', '#edae49', '#30343f'],
  ['#dfe3d8', '#3d5a40', '#a3b18a', '#bc4b32', '#22301f'],
  ['#f3ddc7', '#5f0f40', '#9a031e', '#fb8b24', '#0f4c5c'],
  ['#e8e4dc', '#2d3047', '#93b7be', '#e0a458', '#a44a3f'],
];
const fill = (c, w, h, col) => {
  c.fillStyle = col;
  c.fillRect(0, 0, w, h);
};
const poly = (c, pts) => {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
};

// 1D/2D value-noise для пейзажей и потоков
function noise(r) {
  const g = Float32Array.from({ length: 4096 }, () => r.next());
  const at = (x, y) => g[(((x & 63) << 6) | (y & 63)) & 4095];
  const s = t => t * t * (3 - 2 * t);
  return (x, y = 0) => {
    const X = Math.floor(x),
      Y = Math.floor(y),
      u = s(x - X),
      v = s(y - Y);
    return (at(X, Y) * (1 - u) + at(X + 1, Y) * u) * (1 - v) + (at(X, Y + 1) * (1 - u) + at(X + 1, Y + 1) * u) * v;
  };
}

function suprematism(c: Ctx, w: number, h: number, r: Rng) {
  const p = r.pick(PAL);
  fill(c, w, h, p[0]);
  c.translate(w / 2, h / 2);
  c.rotate(r.float(-0.6, 0.6));
  for (let i = 0; i < 15; i++) {
    c.save();
    c.translate(r.float(-w, w) * 0.36, r.float(-h, h) * 0.34);
    if (r.chance(0.25)) c.rotate(r.float(-1, 1));
    c.fillStyle = r.pick(p.slice(1));
    const k = r.next(),
      s = r.float(30, 230) * (1 - i / 22);
    if (k < 0.55) c.fillRect(-s, -s * r.float(0.06, 0.6), s * 2, s * r.float(0.12, 0.9));
    else if (k < 0.75) {
      c.beginPath();
      c.arc(0, 0, s * 0.6, 0, TAU);
      c.fill();
    } else {
      poly(c, [
        [-s, s * 0.6],
        [s * 0.8, s * 0.4],
        [0, -s],
      ]);
      c.fill();
    }
    c.restore();
  }
  return {
    title: r.pick(['Чёрный квадрат ушёл', 'Композиция №7, без уважения', 'Белым по начальству', 'Супрематический обед']),
    medium: 'супрематизм, холст, масло',
  };
}

function circles(c: Ctx, w: number, h: number, r: Rng) {
  const p = r.pick(PAL);
  fill(c, w, h, p[4]);
  const n = r.int(3, 4),
    m = n + 1,
    cw = w / n,
    ch = h / m;
  for (let y = 0; y < m; y++)
    for (let x = 0; x < n; x++) {
      c.fillStyle = r.pick(p);
      c.fillRect(x * cw + 4, y * ch + 4, cw - 8, ch - 8);
      const R = Math.min(cw, ch) * 0.47,
        k = r.int(3, 6);
      for (let i = 0; i < k; i++) {
        c.fillStyle = r.pick(p);
        c.beginPath();
        c.ellipse(
          x * cw + cw / 2 + r.float(-5, 5),
          y * ch + ch / 2 + r.float(-5, 5),
          R * (1 - i / k),
          R * (1 - i / k) * r.float(0.92, 1.05),
          0,
          0,
          TAU,
        );
        c.fill();
      }
    }
  return { title: r.pick(['Глаза коллектива', 'Двенадцать мнений (лишние)', 'Мишени', 'Собрание жильцов']), medium: 'абстракция, гуашь' };
}

function landscape(c: Ctx, w: number, h: number, r: Rng) {
  const f = noise(r),
    night = r.chance(0.35),
    hue = night ? 230 : r.pick([15, 30, 200, 330]);
  const g = c.createLinearGradient(0, 0, 0, h * 0.7);
  g.addColorStop(0, `hsl(${hue},45%,${night ? 14 : 58}%)`);
  g.addColorStop(1, `hsl(${hue + 25},65%,${night ? 34 : 84}%)`);
  fill(c, w, h, g);
  c.fillStyle = night ? '#f3ecc8' : '#fff1c9';
  c.beginPath();
  c.arc(w * r.float(0.2, 0.8), h * r.float(0.14, 0.32), r.float(34, 66), 0, TAU);
  c.fill();
  for (let l = 0; l < 6; l++) {
    const base = h * (0.42 + l * 0.095),
      amp = 170 - l * 22,
      off = r.float(0, 40);
    c.fillStyle = `hsl(${hue + 100 + l * 6},${18 + l * 5}%,${(night ? 30 : 62) - l * (night ? 4 : 8)}%)`;
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) c.lineTo(x, base - amp * (f(x / (170 - l * 14) + off, l * 7) - 0.35) - 14 * f(x / 22 + off, l));
    c.lineTo(w, h);
    c.fill();
  }
  // берёзы — чтобы было что оклеветать
  for (let i = 0, n = r.int(3, 7); i < n; i++) {
    const x = r.float(20, w - 20),
      t = r.float(9, 20),
      top = h * r.float(0.12, 0.35);
    c.fillStyle = '#e9e6da';
    poly(c, [
      [x - t / 2, h],
      [x + t / 2, h],
      [x + t / 4, top],
      [x - t / 4, top],
    ]);
    c.fill();
    c.fillStyle = '#26231f';
    for (let y = top; y < h; y += r.float(16, 50)) c.fillRect(x - t / 2 + r.float(0, t / 2), y, t * 0.5, 3.5);
    for (let k = 0; k < 90; k++) {
      c.fillStyle = `hsla(${r.float(45, 105)},45%,${night ? 28 : 46}%,.55)`;
      c.beginPath();
      c.ellipse(x + r.float(-75, 75), top + r.float(-60, 170), 11, 6, r.float(0, 3), 0, TAU);
      c.fill();
    }
  }
  return {
    title: r.pick(['Клевета на берёзы', 'Родной простор, вид из очереди', 'Закат завода', 'Утро без разрешения']),
    medium: 'пейзаж, масло',
  };
}

function cubistFace(c: Ctx, w: number, h: number, r: Rng) {
  const p = r.pick(PAL);
  fill(c, w, h, p[0]);
  for (let i = 0; i < 26; i++) {
    const x = r.float(0, w),
      y = r.float(0, h),
      s = r.float(70, 210);
    c.globalAlpha = 0.5;
    c.fillStyle = r.pick(p);
    poly(c, [
      [x, y - s],
      [x + s, y + r.float(-s, s)],
      [x - s * 0.7, y + s * 0.7],
    ]);
    c.fill();
  }
  c.globalAlpha = 1;
  c.lineWidth = 7;
  c.lineJoin = 'round';
  c.strokeStyle = '#1b1715';
  const cx = w / 2,
    cy = h * 0.46,
    W = w * r.float(0.27, 0.34),
    H = h * r.float(0.28, 0.34);
  const ring = Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * TAU,
      k = r.float(0.86, 1.16);
    return [cx + Math.cos(a) * W * k, cy + Math.sin(a) * H * k];
  });
  c.fillStyle = p[1];
  poly(c, [
    [cx - W * 1.5, h],
    [cx - W * 0.5, cy + H * 0.8],
    [cx + W * 0.5, cy + H * 0.8],
    [cx + W * 1.6, h],
  ]);
  c.fill();
  c.stroke();
  ring.forEach((q, i) => {
    c.fillStyle = r.pick(['#e8b98f', '#c98a5e', p[3], '#f1d6b4', p[2]]);
    poly(c, [[cx, cy], q, ring[(i + 1) % 11]]);
    c.fill();
  });
  poly(c, ring);
  c.stroke();
  for (const s of [-1, 1]) {
    const ex = cx + s * W * 0.42,
      ey = cy - H * r.float(0.02, 0.36),
      er = r.float(24, 52);
    c.fillStyle = '#f7f1e3';
    c.beginPath();
    c.ellipse(ex, ey, er, er * r.float(0.5, 1), r.float(-0.5, 0.5), 0, TAU);
    c.fill();
    c.stroke();
    c.fillStyle = '#1b1715';
    c.beginPath();
    c.arc(ex + r.float(-9, 9), ey, er * 0.36, 0, TAU);
    c.fill();
    c.beginPath();
    c.moveTo(ex - er, ey - er * 1.3);
    c.lineTo(ex + er, ey - er * r.float(0.9, 1.9));
    c.stroke();
  }
  c.beginPath();
  c.moveTo(cx - 8, cy - H * 0.2);
  c.lineTo(cx + W * r.float(0.2, 0.42), cy + H * 0.26);
  c.lineTo(cx - 18, cy + H * 0.27);
  c.stroke();
  c.fillStyle = '#9a1b1b';
  c.beginPath();
  c.ellipse(cx + r.float(-28, 28), cy + H * 0.56, W * 0.36, r.float(10, 32), r.float(-0.3, 0.3), 0, TAU);
  c.fill();
  c.stroke();
  return {
    title: r.pick(['Портрет министра (сходство!)', 'Тёща, вид одновременно', 'Автопортрет до зарплаты', 'Ударник, разобранный на части']),
    medium: 'кубизм, холст',
  };
}

function flow(c: Ctx, w: number, h: number, r: Rng) {
  const p = r.pick(PAL),
    f = noise(r);
  fill(c, w, h, p[4]);
  c.lineCap = 'round';
  for (let i = 0; i < 620; i++) {
    let x = r.float(0, w),
      y = r.float(0, h);
    c.strokeStyle = r.pick(p);
    c.lineWidth = r.float(1.5, 8);
    c.globalAlpha = 0.75;
    c.beginPath();
    c.moveTo(x, y);
    for (let k = 0; k < 26; k++) {
      const a = f(x / 180, y / 180) * TAU * 1.7;
      x += Math.cos(a) * 9;
      y += Math.sin(a) * 9;
      c.lineTo(x, y);
    }
    c.stroke();
  }
  c.globalAlpha = 1;
  return {
    title: r.pick(['Ветер перемен (северный)', 'Мысли до протокола', 'Шерсть времени', 'Куда всё катится']),
    medium: 'поток сознания, темпера',
  };
}

function grid(c: Ctx, w: number, h: number, r: Rng) {
  fill(c, w, h, '#f1ece0');
  const col = ['#c8261c', '#1f4e9c', '#edc22e', '#f1ece0', '#f1ece0', '#f1ece0', '#dcd6c6'];
  (function split(x, y, W, H, d) {
    if (d && Math.max(W, H) > 130 && (d > 3 || r.chance(0.8))) {
      const k = r.float(0.28, 0.72);
      if (W > H) {
        split(x, y, W * k, H, d - 1);
        split(x + W * k, y, W * (1 - k), H, d - 1);
      } else {
        split(x, y, W, H * k, d - 1);
        split(x, y + H * k, W, H * (1 - k), d - 1);
      }
    } else {
      c.fillStyle = r.pick(col);
      c.fillRect(x, y, W, H);
      c.lineWidth = 13;
      c.strokeStyle = '#171513';
      c.strokeRect(x, y, W, H);
    }
  })(0, 0, w, h, 6);
  return {
    title: r.pick(['План эвакуации совести', 'Коммуналка, вид сверху', 'Решётка (намёк?)', 'Окно в никуда']),
    medium: 'неопластицизм, эмаль',
  };
}

function tree(c: Ctx, w: number, h: number, r: Rng) {
  const g = c.createRadialGradient(w / 2, h * 0.4, 40, w / 2, h * 0.4, h * 0.75);
  g.addColorStop(0, r.pick(['#f6d9a0', '#e8a87c', '#cfe0dc']));
  g.addColorStop(1, r.pick(['#5e3a4a', '#33424f', '#6b2f22']));
  fill(c, w, h, g);
  c.lineCap = 'round';
  const spread = r.float(0.28, 0.55);
  (function br(x, y, a, len, d) {
    const X = x + Math.cos(a) * len,
      Y = y + Math.sin(a) * len;
    c.strokeStyle = '#1c1412';
    c.lineWidth = d * 2.7;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
    if (d <= 1) {
      if (r.chance(0.35)) {
        c.fillStyle = r.pick(['#c3272b', '#e0a526', '#8c1c13']);
        c.beginPath();
        c.arc(X, Y, r.float(4, 11), 0, TAU);
        c.fill();
      }
      return;
    }
    for (const s of [-1, 1]) br(X, Y, a + s * spread + r.float(-0.2, 0.2), len * r.float(0.68, 0.84), d - 1);
  })(w / 2, h, -Math.PI / 2, h * 0.21, 9);
  return {
    title: r.pick(['Древо познания (не согласовано)', 'Родословная доносчика', 'Дуб. Просто дуб', 'Нервы редактора']),
    medium: 'символизм, тушь',
  };
}

function drip(c: Ctx, w: number, h: number, r: Rng) {
  const p = r.pick(PAL);
  fill(c, w, h, p[0]);
  c.lineCap = 'round';
  for (let i = 0; i < 65; i++) {
    let x = r.float(0, w),
      y = r.float(0, h),
      a = r.float(0, TAU);
    c.strokeStyle = c.fillStyle = r.pick(p.slice(1));
    for (let k = 0; k < 34; k++) {
      a += r.float(-0.7, 0.7);
      const X = x + Math.cos(a) * 24,
        Y = y + Math.sin(a) * 24;
      c.lineWidth = r.float(1, 9);
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(X, Y);
      c.stroke();
      x = X;
      y = Y;
      if (r.chance(0.12)) {
        c.beginPath();
        c.arc(x + r.float(-26, 26), y + r.float(-26, 26), r.float(2, 13), 0, TAU);
        c.fill();
      }
    }
  }
  return {
    title: r.pick(['Уронил и подписал', 'Ремонт в душе', 'Взрыв на складе чувств', 'Без названия и без стыда']),
    medium: 'живопись действия, что было',
  };
}

function carpet(c: Ctx, w: number, h: number, r: Rng) {
  const n = 40,
    m = 52,
    rule = r.pick([90, 150, 30, 105, 73]),
    p = r.pick(PAL),
    s = w / (2 * n - 1),
    sy = h / (2 * m - 1);
  let row = Array.from({ length: n * 2 + 1 }, (_, i) => (i === n ? 1 : +r.chance(0.12)));
  fill(c, w, h, p[4]);
  for (let y = 0; y < m; y++) {
    for (let x = 0; x < n; x++)
      if (row[x]) {
        c.fillStyle = p[(x + y) % 3 ? 1 : 3];
        for (const X of [x, 2 * n - 2 - x]) for (const Y of [y, 2 * m - 2 - y]) c.fillRect(X * s, Y * sy, s + 0.6, sy + 0.6);
      }
    row = row.map((v, i) => (rule >> (((row[i - 1] ?? 0) << 2) | (v << 1) | (row[i + 1] ?? 0))) & 1);
  }
  c.strokeStyle = p[0];
  c.lineWidth = 12;
  c.strokeRect(22, 22, w - 44, h - 44);
  return {
    title: r.pick(['Ковёр с умыслом', 'Узор, похожий на что-то', 'Гобелен «Очередь»', 'Орнамент (шифр?)']),
    medium: 'клеточный автомат, шерсть',
  };
}

function stillLife(c: Ctx, w: number, h: number, r: Rng) {
  const p = r.pick(PAL);
  fill(c, w, h, p[4]);
  c.fillStyle = p[2];
  c.globalAlpha = 0.5;
  c.fillRect(0, 0, w * r.float(0.3, 0.6), h * 0.62);
  c.globalAlpha = 1;
  c.fillStyle = p[0];
  poly(c, [
    [0, h * 0.6],
    [w, h * 0.55],
    [w, h],
    [0, h],
  ]);
  c.fill();
  const shade = (x, y, R, col) => {
    const g = c.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.1, x, y, R);
    g.addColorStop(0, '#fff3d6');
    g.addColorStop(0.25, col);
    g.addColorStop(1, '#1d1210');
    return g;
  };
  // бутылка
  const bx = w * r.float(0.24, 0.42),
    by = h * 0.72;
  c.fillStyle = r.pick(['#2f5d3a', '#5c3b1e', '#31506b']);
  c.beginPath();
  c.moveTo(bx - 58, by);
  c.lineTo(bx - 58, by - 250);
  c.quadraticCurveTo(bx - 54, by - 320, bx - 20, by - 345);
  c.lineTo(bx - 20, by - 450);
  c.lineTo(bx + 20, by - 450);
  c.lineTo(bx + 20, by - 345);
  c.quadraticCurveTo(bx + 54, by - 320, bx + 58, by - 250);
  c.lineTo(bx + 58, by);
  c.fill();
  c.fillStyle = '#efe6cf';
  c.fillRect(bx - 50, by - 215, 100, 105);
  c.fillStyle = '#9a1b1b';
  c.font = '600 32px Oswald';
  c.textAlign = 'center';
  c.fillText(r.pick(['КЕФИР', '40°', 'УКСУС', 'ЯД']), bx, by - 150);
  c.fillStyle = 'rgba(255,255,255,.22)';
  c.fillRect(bx - 45, by - 245, 9, 225);
  for (let i = 0, n = r.int(3, 6); i < n; i++) {
    const R = r.float(42, 72),
      x = w * 0.45 + i * r.float(55, 78),
      y = h * r.float(0.71, 0.82);
    c.fillStyle = 'rgba(0,0,0,.25)';
    c.beginPath();
    c.ellipse(x + 14, y + R * 0.85, R * 1.1, R * 0.28, 0, 0, TAU);
    c.fill();
    c.fillStyle = shade(x, y, R, r.pick(['#c3272b', '#d98a1f', '#7a9a2e']));
    c.beginPath();
    c.arc(x, y, R, 0, TAU);
    c.fill();
  }
  // селёдка
  c.save();
  c.translate(w * 0.4, h * 0.9);
  c.rotate(-0.12);
  c.fillStyle = '#8fa3ad';
  c.strokeStyle = '#26313a';
  c.lineWidth = 5;
  c.beginPath();
  c.ellipse(0, 0, 185, 40, 0, 0, TAU);
  c.fill();
  c.stroke();
  poly(c, [
    [170, 0],
    [245, -45],
    [245, 45],
  ]);
  c.fill();
  c.stroke();
  c.fillStyle = '#fff';
  c.beginPath();
  c.arc(-140, -8, 11, 0, TAU);
  c.fill();
  c.stroke();
  c.restore();
  return {
    title: r.pick(['Натюрморт с намёком', 'Ужин холостяка', 'Селёдка смотрит', 'Завтрак вместо отчёта']),
    medium: 'натюрморт, масло',
  };
}

function child(c: Ctx, w: number, h: number, r: Rng) {
  fill(c, w, h, '#f6f1e2');
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const wob = (pts, col, lw = 8) => {
    c.strokeStyle = col;
    c.lineWidth = lw;
    c.beginPath();
    pts.forEach(([x, y], i) => {
      const X = x + r.float(-6, 6),
        Y = y + r.float(-6, 6);
      i ? c.lineTo(X, Y) : c.moveTo(X, Y);
    });
    c.stroke();
  };
  const circ = (x, y, R, col) =>
    wob(
      Array.from({ length: 19 }, (_, i) => [x + Math.cos((i / 18) * TAU) * R, y + Math.sin((i / 18) * TAU) * R]),
      col,
    );
  for (let i = 0; i < 46; i++)
    wob(
      [
        [(i * w) / 45, h * 0.86],
        [(i * w) / 45 + 9, h * 0.8],
      ],
      '#4c9a3f',
      7,
    );
  circ(w * 0.84, h * 0.13, 56, '#e7a913');
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU;
    wob(
      [
        [w * 0.84 + Math.cos(a) * 72, h * 0.13 + Math.sin(a) * 72],
        [w * 0.84 + Math.cos(a) * 112, h * 0.13 + Math.sin(a) * 112],
      ],
      '#e7a913',
    );
  }
  wob(
    [
      [60, h * 0.8],
      [60, h * 0.5],
      [255, h * 0.5],
      [255, h * 0.8],
      [60, h * 0.8],
    ],
    '#8a4b2a',
  );
  wob(
    [
      [42, h * 0.5],
      [158, h * 0.34],
      [275, h * 0.5],
    ],
    '#c3272b',
    10,
  );
  wob(
    [
      [125, h * 0.57],
      [190, h * 0.57],
      [190, h * 0.65],
      [125, h * 0.65],
      [125, h * 0.57],
    ],
    '#2c5b9d',
  );
  const x = w * 0.63,
    y = h * 0.52,
    fat = r.float(85, 125);
  circ(x, y - fat * 1.3, 48, '#26231f');
  circ(x, y, fat, '#26231f');
  circ(x, y, fat * 0.94, '#8a6fb0');
  wob(
    [
      [x - 24, y - fat * 1.3],
      [x - 17, y - fat * 1.3],
    ],
    '#26231f',
    11,
  );
  wob(
    [
      [x + 17, y - fat * 1.3],
      [x + 24, y - fat * 1.3],
    ],
    '#26231f',
    11,
  );
  wob(
    [
      [x - 24, y - fat * 1.3 + 27],
      [x, y - fat * 1.3 + 14],
      [x + 24, y - fat * 1.3 + 27],
    ],
    '#c3272b',
    7,
  );
  wob(
    [
      [x - fat, y - 20],
      [x - fat - 65, y - 85],
    ],
    '#26231f',
  );
  wob(
    [
      [x + fat, y - 20],
      [x + fat + 40, y - 75],
    ],
    '#26231f',
  );
  wob(
    [
      [x - 30, y + fat],
      [x - 34, h * 0.82],
    ],
    '#26231f',
  );
  wob(
    [
      [x + 30, y + fat],
      [x + 34, h * 0.82],
    ],
    '#26231f',
  );
  c.fillStyle = '#c3272b';
  c.font = '60px "Marck Script"';
  c.textAlign = 'center';
  c.fillText(r.pick(['ДЯДЯ ЦЕНЗОР', 'ОН ВСЁ ЗАПРЕТИЛ', 'МОЙ ПАПА НАЧАЛЬНИК']), w / 2, h * 0.95);
  return { title: r.pick(['Рисунок с утренника', 'Дядя, который не улыбается', 'Моя семья (без справки)']), medium: 'карандаш, 6 лет' };
}

// ─── реестр ───
type Paint = (c: Ctx, w: number, h: number, r: Rng) => { title: string; medium: string };
const gen = (id: string, can: Tag[], fn: Paint): ArtGen => ({ id, can, paint: (c, w, h, r) => ({ ...fn(c, w, h, r), tags: can }) });
export const ARTS: ArtGen[] = [
  gen('suprematism', ['squares'], suprematism),
  gen('circles', ['circles'], circles),
  gen('landscape', ['birch'], landscape),
  gen('cubist', ['face'], cubistFace),
  gen('flow', [], flow),
  gen('grid', ['squares'], grid),
  gen('tree', ['tree'], tree),
  gen('drip', [], drip),
  gen('carpet', [], carpet),
  gen('stilllife', ['fish', 'bottle'], stillLife),
  gen('child', ['sun', 'handwriting'], child),
];

// Невозможная лестница.
import type { Rng } from '../../core/rng.ts';
import type { ArtDoc, Ctx, Tag } from '../../types.ts';
import { maria, orb, person } from './figures.ts';
import { al, at, doc, dot, fill, lin, line, lit, paint, poly, ring, tex, text, variant, vignette } from './kit.ts';
import type { Pt } from './kit.ts';

// ─────────── невозможная лестница ───────────
export function stairs(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc {
  const v = variant(r, want, { ring: ['stairs', 'queue'], moon: ['stairs', 'moon'], gravity: ['stairs'] }),
    K = '#221f22',
    [T, Lt, Dk, bg0, bg1] = r.pick([
      ['#ddd3bc', '#a89e8a', '#5f5850', '#e9e0c8', '#b8ad95'],
      ['#e0c8a0', '#b8845a', '#6b3f30', '#f0dfba', '#c9a478'],
      ['#c9d2cc', '#86989a', '#435560', '#dfe4da', '#94a5a6'],
    ] as const),
    coats = ['#8e2f22', '#2f3f4a', '#5f5a3a', '#4a2f3f'];
  fill(c, w, h, lin(c, 0, 0, 0, h, bg0, bg1));
  c.lineJoin = 'round';
  const tags: Tag[] = ['stairs'];
  let titles: string[];
  /** Кирпич в изометрии: верх в (x,y), полуширины U и U/2, стены вниз на d. */
  const U = 47;
  const block = (x: number, y: number, d: number) => {
    poly(c, [
      [x - U, y],
      [x, y + U / 2],
      [x, y + U / 2 + d],
      [x - U, y + d],
    ]);
    paint(c, d > 200 ? lin(c, 0, y, 0, y + d, Lt, lit(Lt, -0.45)) : Lt, K, 1.6);
    poly(c, [
      [x + U, y],
      [x, y + U / 2],
      [x, y + U / 2 + d],
      [x + U, y + d],
    ]);
    paint(c, d > 200 ? lin(c, 0, y, 0, y + d, Dk, lit(Dk, -0.5)) : Dk, K, 1.6);
    poly(c, [
      [x, y - U / 2],
      [x + U, y],
      [x, y + U / 2],
      [x - U, y],
    ]);
    paint(c, T, K, 1.8);
  };
  const man = (x: number, y: number, s: number, rot = 0, back = r.chance(0.5), sad = false) =>
    at(c, x, y, s, rot, () =>
      person(c, { coat: r.pick(coats), dark: K, skin: '#e3bd96', hat: sad ? 4 : r.int(0, 4), bag: r.int(0, 2), back }),
    );
  if (v === 'ring') {
    tags.push('queue');
    // замкнутый марш: каждый виток выше самого себя
    const rise = U / 5, // при маршах 3-3-7-7 круг смыкается ровно
      steps: Pt[] = [];
    let [x, y] = [w * 0.5 + U * 2, h * 0.52];
    for (const [dx, dy, n] of [
      [1, -1, 3],
      [-1, -1, 3],
      [-1, 1, 7],
      [1, 1, 7],
    ] as const)
      for (let i = 0; i < n; i++) {
        x += dx * U;
        y += (dy * U) / 2 - rise;
        steps.push([x, y]);
      }
    // здание под ними
    const bottom = h * 0.86;
    for (let i = 0; i < 6; i++) dot(c, w * 0.46, bottom + 24, 330 - i * 34, 'rgba(34,31,34,.08)', 60 - i * 6);
    const order = steps.map((p, i) => ({ p, i })).sort((a, b) => a.p[1] - b.p[1]);
    for (const { p, i } of order) {
      const front = i >= 13 || i < 3;
      block(p[0], p[1], front ? bottom - p[1] - Math.abs(p[0] - steps[19]![0]) * 0.5 : 74);
      if (i % 2 === 0 || i === 7) man(p[0], p[1] + 3, 0.78, 0, i < 6, i === 8);
    }
    // окна приёмных в фасаде
    for (let q = 0; q < 3; q++)
      for (let k = 0; k < 5; k++) {
        const X = steps[19]![0] - 46 - k * 52,
          Y = h * 0.66 + q * 66 - k * 26 + 26;
        poly(c, [
          [X, Y],
          [X + 24, Y + 12],
          [X + 24, Y + 48],
          [X, Y + 36],
        ]);
        paint(c, r.chance(0.3) ? '#e8bf5a' : lit(Dk, -0.5), K, 1.6);
      }
    const [dx, dy] = [steps[19]![0] + 36, h * 0.77];
    poly(c, [
      [dx, dy + 12],
      [dx + 46, dy - 11],
      [dx + 46, dy + 62],
      [dx, dy + 85],
    ]);
    paint(c, lit(K, 0.08), K, 2);
    at(c, w * 0.86, bottom + 30, 1, 0, () => {
      man(0, 0, 0.95, 0, false);
    });
    text(c, 'ВЫХОД ЭТАЖОМ ВЫШЕ', w * 0.5, h * 0.075, 'osw', 30, al(K, 0.75), w * 0.8);
    titles = [
      'Очередь замкнулась',
      'Вверх, вверх, и снова первый этаж',
      'Карьерный рост по кругу',
      'Каждый за последним',
      'Выход этажом выше',
      'Лестница без конца рабочего дня',
    ];
  } else if (v === 'moon') {
    tags.push('moon');
    fill(c, w, h, lin(c, 0, 0, 0, h, '#141b30', '#2f4464', '#7a8a94'));
    for (let i = 0; i < 90; i++) dot(c, r.float(0, w), r.float(0, h * 0.7), r.float(0.7, 2.2), `rgba(255,248,224,${r.float(0.3, 0.95)})`);
    orb(c, w * 0.7, h * 0.19, 112, '#f1e6c2', '#cdd3c0', 2.4);
    maria(c, w * 0.7, h * 0.19, 112);
    // марши зигзагом висят сами на себе
    const steps: Pt[] = [];
    let [x, y] = [w * 0.14, h * 0.9];
    for (const [d, n] of [
      [1, 10],
      [-1, 8],
      [1, 9],
    ] as const)
      for (let i = 0; i < n; i++) {
        steps.push([x, y]);
        x += d * U;
        y -= d > 0 ? 25 : 23;
        if (i === n - 1) y -= 6;
      }
    steps.forEach(([X, Y], i) => {
      const k = i / steps.length;
      block(X, Y, 26 + (1 - k) * 34);
    });
    for (const i of [2, 7, 13, 21]) man(steps[i]![0], steps[i]![1] + 3, 0.92 - i * 0.008, 0, true);
    const e = steps.at(-1)!;
    // дверь на луну закрыта на обед
    at(c, e[0] + 14, e[1] - 2, 1, 0, () => {
      c.fillStyle = '#6b2f22';
      c.fillRect(-26, -112, 54, 114);
      c.strokeStyle = K;
      c.lineWidth = 3;
      c.strokeRect(-26, -112, 54, 114);
      dot(c, 18, -52, 4, '#e6c05a');
      c.fillStyle = '#f0e6c8';
      c.fillRect(-19, -94, 40, 20);
      text(c, 'ОБЕД', 1, -78, 'osw', 15, '#8e2416', 36);
    });
    titles = [
      'Лестница к луне, перерыв',
      'Приём на луне по вторникам',
      'Дошёл, а там обед',
      'Последняя инстанция',
      'Путь наверх без перил',
      'Небесная канцелярия закрыта',
    ];
  } else {
    // три верха, ни одного низа
    const flight = (x: number, y: number, rot: number, n: number, s: number, who: number) =>
      at(c, x, y, s, rot, () => {
        const S = 44,
          H = 30,
          D = 30;
        for (let i = n - 1; i >= 0; i--) {
          const [a, b] = [i * S, -(i + 1) * H];
          poly(c, [
            [a, b],
            [a + D, b - D * 0.6],
            [a + S + D, b - D * 0.6],
            [a + S, b],
          ]);
          paint(c, T, K, 1.8);
          poly(c, [
            [a, b],
            [a + S, b],
            [a + S, b + H * 2.1],
            [a, b + H * (i ? 3.1 : 1)],
          ]);
          paint(c, Lt, null);
          poly(c, [
            [a, b],
            [a + D, b - D * 0.6],
            [a + D, b + H - D * 0.6],
            [a, b + H],
          ]);
          paint(c, Dk, K, 1.6);
        }
        const p: Pt[] = [[0, 0]];
        for (let i = 0; i < n; i++) p.push([i * S, -(i + 1) * H], [(i + 1) * S, -(i + 1) * H]);
        poly(c, [...p, [n * S, -(n - 2.1) * H], [S * 0.6, 0]]);
        paint(c, null, K, 2.2);
        for (let i = 0; i < who; i++) {
          const q = Math.floor(((i + 0.5) / who) * n);
          at(c, q * S + 36, -(q + 1) * H - 7, 0.92, 0, () =>
            person(c, { coat: r.pick(coats), dark: K, skin: '#e3bd96', hat: r.int(0, 4), bag: r.int(0, 2) }),
          );
        }
      });
    const door = (x: number, y: number, rot: number, s: string) =>
      at(c, x, y, 1, rot, () => {
        c.fillStyle = lit(Dk, -0.35);
        c.fillRect(-46, -150, 92, 150);
        c.fillStyle = '#7a3a28';
        c.fillRect(-36, -140, 72, 140);
        c.strokeStyle = K;
        c.lineWidth = 2.4;
        c.strokeRect(-36, -140, 72, 140);
        dot(c, 24, -66, 4.4, '#e6c05a');
        c.fillStyle = '#f0e6c8';
        c.fillRect(-25, -122, 50, 24);
        text(c, s, 0, -103, 'osw', 17, '#8e2416', 44);
      });
    // стены трёх согласий
    poly(c, [
      [0, 0],
      [w * 0.3, h * 0.16],
      [w * 0.3, h * 0.8],
      [0, h],
    ]);
    paint(c, lin(c, 0, 0, w * 0.3, 0, Lt, lit(Lt, 0.3)), K, 2);
    poly(c, [
      [w, 0],
      [w * 0.72, h * 0.16],
      [w * 0.72, h * 0.8],
      [w, h],
    ]);
    paint(c, lin(c, w * 0.72, 0, w, 0, lit(Dk, 0.25), Dk), K, 2);
    poly(c, [
      [0, h],
      [w * 0.3, h * 0.8],
      [w * 0.72, h * 0.8],
      [w, h],
    ]);
    paint(c, lin(c, 0, h * 0.8, 0, h, T, Lt), K, 2);
    poly(c, [
      [0, 0],
      [w * 0.3, h * 0.16],
      [w * 0.72, h * 0.16],
      [w, 0],
    ]);
    paint(c, lin(c, 0, 0, 0, h * 0.16, lit(Dk, -0.1), Dk), K, 2);
    door(w * 0.51, h * 0.8, 0, '40');
    door(w * 0.51, h * 0.17, Math.PI, '40');
    door(w * 0.08, h * 0.46, Math.PI / 2, '40');
    flight(w * 0.06, h * 0.99, 0, 11, 0.98, 3);
    flight(w * 0.93, h * 0.93, -Math.PI / 2, 12, 0.92, 3);
    flight(w * 0.96, h * 0.1, Math.PI, 9, 0.9, 2);
    titles = [
      'Кабинет 40, три входа',
      'Каждый прав на своём этаже',
      'Верх уточняется',
      'Планировка после реформы',
      'Все идут наверх, все в разный',
      'Здание согласовали по частям',
    ];
  }
  // литографский штрих и зерно камня
  c.save();
  c.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 90; i++)
    line(
      c,
      [
        [i * 16 - h * 0.5, h],
        [i * 16, 0],
      ],
      'rgba(60,54,54,.07)',
      1.4,
    );
  c.restore();
  tex(c, w, h, 'grain', 1);
  tex(c, w, h, 'cloud', 0.5, 'overlay');
  vignette(c, w, h, 0.32, '20,16,20');
  return doc(r, titles, ['литография, перспектива по приказу', 'литография, 3 точки схода', 'графика, карандаш, головокружение'], tags);
}

// Мебель и утварь: шкаф с делами, бюст, сейф, вешалка, картотека, глобус, стул, фикус.
import * as THREE from 'three';
import type { Mats } from '../materials.ts';
import { ball, box, caps, cyl, group, hitBox, lathe, mesh, worldUV } from '../kit.ts';
import type { Atlas } from './atlas.ts';
import { FILES } from './labels.ts';
import { contact } from '../materials.ts';
import { bar, gloss, molding, onWall, tint } from './parts.ts';
import { BACK, W } from './plan.ts';

export interface Ctx {
  mats: Mats;
  atlas: Atlas;
  root: THREE.Group; // сюда — невидимые цели
  stat: THREE.Group; // сюда — неподвижное, потом склеится
}
const HALF = Math.PI / 2;
/** Тень под мебелью на полу. */
export const spot = (x: number, z: number, w: number, d: number) => contact(w, d, x, 0.003, z);

export function shelf({ mats, atlas, root, stat }: Ctx): void {
  const g = group(mesh(worldUV(new THREE.BoxGeometry(1.0, 2.2, 0.03), 0.7), mats.oak, 0, 1.1, -0.165));
  for (const x of [-0.5, 0.5]) g.add(mesh(worldUV(bar(0.05, 2.2, 0.36), 0.7), mats.oak, x, 1.1, 0));
  g.add(
    mesh(
      worldUV(
        molding(
          [
            [0, 0],
            [0.02, 0],
            [0.03, 0.03],
            [0.055, 0.05],
            [0.055, 0.075],
            [0, 0.075],
          ],
          1.16,
        ),
        0.7,
      ),
      mats.oak,
      0,
      2.14,
      0.17,
    ),
    mesh(worldUV(bar(1.14, 0.03, 0.42), 0.7), mats.oak, 0, 2.205, 0.02),
    mesh(worldUV(bar(1.08, 0.09, 0.4), 0.7), mats.oak, 0, 0.045, 0.01),
  );
  const cover = ['#7a2a22', '#2d4a3a', '#3a3d57', '#8a6a35', '#54302a', '#b8a67c'],
    band = ['#d3a548', '#c9b98a', '#d3a548', '#33200f', '#d3a548', '#7a2a22'];
  for (let s = 0; s < 6; s++) {
    const y = 0.09 + s * 0.41;
    if (s) g.add(mesh(worldUV(bar(0.96, 0.03, 0.34), 0.7), mats.oak, 0, y, 0));
    if (s === 5) break;
    for (let x = -0.45, i = 0; x < 0.42; i++) {
      const w = 0.036 + ((i * 7 + s * 3) % 5) * 0.009,
        h = 0.25 + ((i * 5 + s) % 4) * 0.024,
        k = (i * 3 + s * 2 + (i >> 2)) % 6;
      if (x + w > 0.46) break;
      if ((i + s * 2) % 9 !== 5) {
        g.add(tint(new THREE.BoxGeometry(w, h, 0.22), cover[k]!, x + w / 2, y + 0.015 + h / 2, 0.02));
        for (const v of [0.18, 0.8])
          g.add(tint(new THREE.BoxGeometry(w + 0.001, 0.014, 0.002), band[k]!, x + w / 2, y + 0.015 + h * v, 0.131));
      } else
        g.add(
          tint(new THREE.BoxGeometry(w, h - 0.03, 0.16), '#efe6cc', x + w / 2, y + h / 2, 0.02),
          atlas.plane('gone', w, h - 0.03, x + w / 2, y + h / 2, 0.102),
        );
      x += w + 0.004;
    }
  }
  // полка под замком
  const cy = 0.09 + 3 * 0.41 + 0.16;
  for (let i = 0; i < 25; i++) {
    const t = i / 24,
      x = -0.47 + t * 0.94,
      y = cy - Math.sin(t * Math.PI) * 0.055;
    g.add(mesh(new THREE.TorusGeometry(0.02, 0.0055, 5, 9), mats.iron, x, y, 0.158, i % 2 ? 1.1 : -0.35, 0, Math.cos(t * Math.PI) * -0.17));
  }
  g.add(
    mesh(bar(0.085, 0.075, 0.034, 0.01), mats.brass, 0, cy - 0.115, 0.172),
    mesh(new THREE.TorusGeometry(0.026, 0.0065, 6, 12, Math.PI), mats.iron, 0, cy - 0.08, 0.172),
    tint(new THREE.BoxGeometry(0.008, 0.024, 0.002), '#1a1412', 0, cy - 0.118, 0.19),
  );
  g.position.set(2.45, 0, BACK + 0.24);
  stat.add(g);
  stat.add(spot(2.45, BACK + 0.3, 1.5, 0.75));
  hitBox(root, 1.0, 1.7, 0.36, { type: 'decor:books', label: 'Изъятое' }, 2.45, 1.05, BACK + 0.22);
  hitBox(root, 1.0, 0.3, 0.42, { type: 'decor:chained', label: 'Полка на цепи' }, 2.45, cy - 0.02, BACK + 0.24);
}

/** Бюст мыслителя: повязка на глазах — чтобы не читал через плечо. */
export function bust({ mats, atlas, root, stat }: Ctx): void {
  const p = mats.plaster,
    g = group(
      mesh(cyl(0.1, 0.12, 0.05, 24), p, 0, 0.025, 0),
      mesh(cyl(0.06, 0.09, 0.05, 20), p, 0, 0.075, 0),
      mesh(
        lathe(
          [
            [0.05, 0],
            [0.12, 0.02],
            [0.165, 0.09],
            [0.15, 0.14],
            [0.075, 0.185],
            [0.058, 0.25],
          ],
          24,
        ),
        p,
        0,
        0.09,
        0,
      ),
    );
  g.children[2]!.scale.z = 0.72;
  const head = mesh(ball(0.092, 20, 14), p, 0, 0.415, 0.012);
  head.scale.set(0.92, 1.16, 1.02);
  const beard = mesh(ball(0.066, 14, 10), p, 0, 0.345, 0.05);
  beard.scale.set(0.95, 1.05, 0.8);
  g.add(head, beard, mesh(new THREE.ConeGeometry(0.02, 0.06, 7), p, 0, 0.41, 0.112, -0.25));
  for (let i = 0; i < 11; i++) {
    const a = -0.4 + (i / 10) * (Math.PI + 0.8);
    g.add(mesh(ball(0.027, 8, 6), p, Math.cos(a) * 0.082, 0.44 + Math.sin(a) * 0.075, -0.01)); // кудри
  }
  for (let i = 0; i < 5; i++) g.add(mesh(ball(0.02, 8, 6), p, (i - 2) * 0.024, 0.292 + Math.abs(i - 2) * 0.012, 0.078));
  g.add(
    tint(new THREE.CylinderGeometry(0.103, 0.1, 0.045, 24, 1, true), '#17131a', 0, 0.437, 0.012, -0.05),
    tint(bar(0.03, 0.12, 0.008), '#17131a', 0.105, 0.38, -0.02, 0, 0.3, 0.3),
    tint(bar(0.03, 0.09, 0.008), '#17131a', 0.115, 0.4, 0.0, 0, 0, 0.75),
    mesh(bar(0.15, 0.032, 0.012), mats.gold, 0, 0.03, 0.116),
    atlas.plane('blind', 0.14, 0.026, 0, 0.03, 0.1235),
  );
  g.position.set(2.45, 2.22, BACK + 0.26);
  g.rotation.y = -0.35;
  stat.add(g);
  hitBox(root, 0.36, 0.58, 0.32, { type: 'decor:bust', label: 'Бюст' }, 2.45, 2.52, BACK + 0.26);
}

export function safe({ mats, atlas, root, stat }: Ctx): void {
  const green = '#245040',
    dark = '#1a3c30',
    g = group(
      gloss(box(0.7, 0.86, 0.56, 0.03), green, 0, 0.49, 0),
      gloss(bar(0.6, 0.74, 0.03, 0.02), dark, 0, 0.49, 0.275),
      gloss(bar(0.54, 0.68, 0.04, 0.024), green, 0, 0.49, 0.285),
    );
  for (const x of [-0.28, 0.28]) g.add(gloss(bar(0.09, 0.07, 0.5, 0.012), '#17161a', x, 0.035, 0));
  for (const y of [0.24, 0.74]) g.add(mesh(cyl(0.02, 0.02, 0.11, 12), mats.brass, 0.315, y, 0.29));
  // штурвал и лимб
  g.add(
    mesh(new THREE.TorusGeometry(0.085, 0.011, 8, 28), mats.brass, -0.08, 0.45, 0.35),
    mesh(cyl(0.026, 0.03, 0.06, 16), mats.brass, -0.08, 0.45, 0.335, HALF),
  );
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    g.add(mesh(cyl(0.007, 0.007, 0.13, 6), mats.brass, -0.08 + Math.cos(a) * 0.055, 0.45 + Math.sin(a) * 0.055, 0.35, 0, 0, a - HALF));
  }
  g.add(
    mesh(cyl(0.046, 0.05, 0.022, 28), mats.brass, 0.13, 0.62, 0.315, HALF),
    gloss(cyl(0.03, 0.034, 0.03, 20), '#17161a', 0.13, 0.62, 0.322, HALF),
  );
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.add(
      tint(
        new THREE.BoxGeometry(0.003, 0.009, 0.002),
        '#2b2018',
        0.13 + Math.cos(a) * 0.04,
        0.62 + Math.sin(a) * 0.04,
        0.327,
        0,
        0,
        a - HALF,
      ),
    );
  }
  // бумажки «опечатано» через щель двери и сургуч
  for (const [y, r] of [
    [0.8, 0.05],
    [0.3, -0.09],
  ] as const) {
    g.add(atlas.plane('sealed', 0.22, 0.037, -0.185, y, 0.313, 0, 0, r));
    g.add(gloss(cyl(0.013, 0.015, 0.008, 12), '#a3201d', -0.288, y - r * 0.1, 0.316, HALF));
  }
  // папки сверху
  for (const [i, c] of ['#b8a67c', '#8a5a35', '#c7b48a'].entries())
    g.add(tint(new THREE.BoxGeometry(0.34, 0.035, 0.26), c, 0.08, 0.94 + i * 0.036, -0.04, 0, 0.1 - i * 0.13));
  g.add(tint(new THREE.BoxGeometry(0.012, 0.112, 0.268), '#7e1a1c', 0.08, 0.976, -0.04, 0, -0.02));
  g.position.set(-2.62, 0, BACK + 0.4);
  g.rotation.y = 0.12;
  stat.add(g);
  stat.add(spot(-2.6, BACK + 0.45, 1.15, 0.95));
  stat.add(mesh(bar(0.62, 0.155, 0.016), mats.gold, -2.6, 1.2, BACK + 0.01), atlas.plane('vault', 0.59, 0.129, -2.6, 1.2, BACK + 0.0215));
  hitBox(root, 0.8, 1.3, 0.62, { type: 'vault', label: 'Спецхран' }, -2.62, 0.65, BACK + 0.4);
}

/** Пальто прежнего цензора: вышел на минуту. */
export function coat({ mats, root, stat }: Ctx): void {
  const g = group(mesh(cyl(0.018, 0.022, 1.78, 12), mats.oak, 0, 0.92, 0), mesh(ball(0.032, 12, 8), mats.brass, 0, 1.83, 0));
  for (let i = 0; i < 4; i++) {
    const a = i * HALF + 0.78,
      c = Math.cos(a),
      s = Math.sin(a);
    g.add(
      mesh(caps(0.015, 0.3), mats.oak, c * 0.13, 0.07, s * 0.13, s * 1.15, 0, -c * 1.15),
      mesh(caps(0.009, 0.1), mats.brass, c * 0.07, 1.68, s * 0.07, s * 0.9, 0, -c * 0.9),
    );
  }
  const cloth = '#5b4632',
    dark = '#46341f',
    body = tint(
      lathe(
        [
          [0.215, 0],
          [0.19, 0.2],
          [0.16, 0.55],
          [0.17, 0.75],
          [0.165, 0.92],
          [0.1, 0.99],
          [0.03, 1.02],
        ],
        26,
      ),
      cloth,
      0,
      0.55,
      0.05,
    );
  body.scale.z = 0.62;
  g.add(body, tint(bar(0.014, 0.9, 0.01), dark, 0.02, 1.03, 0.178, -0.035));
  for (const s of [-1, 1]) {
    g.add(
      tint(caps(0.05, 0.5), cloth, s * 0.2, 1.14, 0.05, 0, 0, s * 0.1),
      tint(cyl(0.057, 0.06, 0.06, 14), dark, s * 0.228, 0.87, 0.05, 0, 0, s * 0.1),
      tint(bar(0.07, 0.26, 0.016), dark, s * 0.05, 1.42, 0.14, -0.2, 0, s * 0.32),
      tint(bar(0.1, 0.035, 0.014), dark, s * 0.105, 0.98, 0.165, 0, s * 0.45, s * 0.1),
      gloss(cyl(0.013, 0.013, 0.008, 10), '#1b1412', 0.05, 1.12 - (s + 1) * 0.12, 0.176, HALF),
    );
  }
  g.add(
    tint(new THREE.TorusGeometry(0.075, 0.03, 8, 18), '#8e1c18', 0, 1.53, 0.05, HALF, 0, 0),
    tint(bar(0.075, 0.46, 0.022), '#8e1c18', -0.055, 1.31, 0.158, -0.06, 0, 0.06),
  );
  // шляпа
  const hat = group(
    tint(
      lathe(
        [
          [0, 0],
          [0.155, 0.012],
          [0.16, 0.02],
          [0.095, 0.02],
          [0.088, 0.09],
          [0.07, 0.115],
          [0.03, 0.1],
          [0, 0.098],
        ],
        26,
      ),
      '#3a3330',
    ),
    tint(cyl(0.0965, 0.0975, 0.026, 26), '#7e1a1c', 0, 0.034, 0),
  );
  hat.position.set(0.02, 1.8, 0.02);
  hat.rotation.set(0.16, 0, -0.12);
  g.add(hat);
  g.position.set(-1.58, 0, BACK + 0.36);
  stat.add(g);
  stat.add(spot(-1.58, BACK + 0.38, 0.8, 0.6));
  hitBox(root, 0.5, 1.4, 0.36, { type: 'decor:coat', label: 'Пальто на вешалке' }, -1.58, 1.25, BACK + 0.38);
}

export function files({ mats, atlas, root, stat }: Ctx): void {
  const g = group(),
    w = 0.5,
    h = 0.3;
  g.add(
    mesh(worldUV(new THREE.BoxGeometry(w * 2 + 0.06, h * 4 + 0.08, 0.5), 0.7), mats.oak, 0, 0.66, 0.25),
    mesh(worldUV(bar(w * 2 + 0.14, 0.035, 0.57), 0.7), mats.oak, 0, 1.315, 0.26),
    mesh(worldUV(bar(w * 2 + 0.1, 0.07, 0.54), 0.7), mats.oak, 0, 0.035, 0.25),
  );
  FILES.forEach((name, i) => {
    const x = (Math.floor(i / 4) - 0.5) * (w + 0.01),
      y = 1.13 - (i % 4) * (h + 0.005),
      out = name === 'ПРОЧЕЕ НЕЛЬЗЯ' ? 0.14 : 0;
    g.add(
      mesh(worldUV(bar(w - 0.03, h - 0.025, 0.03, 0.009), 0.9, true), mats.oak, x, y, 0.508 + out),
      mesh(bar(0.245, 0.074, 0.008), mats.brass, x, y + 0.045, 0.524 + out),
      atlas.plane('file:' + name, 0.22, 0.056, x, y + 0.045, 0.5292 + out),
      mesh(new THREE.TorusGeometry(0.03, 0.007, 6, 12, Math.PI), mats.brass, x, y - 0.045, 0.527 + out, 0.35, 0, Math.PI),
    );
    if (out) {
      g.add(mesh(worldUV(new THREE.BoxGeometry(w - 0.05, h - 0.08, out), 0.7), mats.oak, x, y - 0.025, 0.5 + out / 2));
      for (let k = 0; k < 6; k++)
        g.add(
          atlas.plane(
            'page',
            0.2,
            0.24,
            x - 0.1 + k * 0.035,
            y + 0.07 + (k % 3) * 0.02,
            0.515 + k * 0.018,
            -0.15,
            0,
            (k % 3) * 0.12 - 0.12,
          ),
        );
    }
    if (name === 'МОЖНО')
      for (const s of [-1, 1]) g.add(tint(bar(0.52, 0.055, 0.02), '#a9825a', x, y - 0.03, 0.545 + s * 0.011, 0, 0, s * 0.5)); // заколочено
  });
  stat.add(onWall(g, 'right', 0.28, 0, 0.05));
  stat.add(spot(W - 0.35, 0.28, 1.0, 1.4));
  hitBox(root, 0.6, 1.33, 1.06, { type: 'decor:files', label: 'Картотека' }, W - 0.33, 0.66, 0.28);
  // радиоприёмник
  const r = group(
    mesh(worldUV(box(0.5, 0.33, 0.22, 0.03), 0.9), mats.oak, 0, 0.18, 0),
    atlas.plane('radio', 0.44, 0.286, 0, 0.18, 0.1125),
    tint(bar(0.44, 0.02, 0.18), '#241a16', 0, 0.01, 0),
  );
  for (const [x, y] of [
    [0.105, 0.09],
    [0.17, 0.09],
  ] as const)
    r.add(mesh(cyl(0.022, 0.024, 0.026, 16), mats.brass, x, y, 0.122, HALF));
  onWall(r, 'right', 0.06, 1.333, 0.3);
  r.rotation.y -= 0.12;
  stat.add(r);
  hitBox(root, 0.24, 0.36, 0.5, { type: 'decor:radio', label: 'Радиоприёмник' }, W - 0.3, 1.51, 0.06);
  // перевязанные дела
  for (let i = 0; i < 4; i++)
    stat.add(
      tint(
        new THREE.BoxGeometry(0.22, 0.045, 0.3),
        ['#b8a67c', '#8a5a35', '#c7b48a', '#6b3a2a'][i]!,
        W - 0.32,
        1.357 + i * 0.046,
        0.56,
        0,
        0.2 - i * 0.13,
      ),
    );
}

/** Глобус, из которого вырезали лишнее. */
export function globe({ mats, atlas, root, stat }: Ctx): void {
  const g = group(),
    r = 0.27,
    cut = 0.95;
  const s = mesh(atlas.fit(new THREE.SphereGeometry(r, 36, 20, 0, Math.PI * 2 - cut), 'globe'), atlas.material),
    half = () => new THREE.CircleGeometry(r * 0.995, 24, -HALF, Math.PI);
  const inner = group(s);
  // стенки выреза: слои, как у торта
  for (const [a, flip] of [
    [0, false],
    [Math.PI * 2 - cut, true],
  ] as const)
    for (const [k, c] of [
      [1, '#a9774a'],
      [0.93, '#d8b06a'],
      [0.7, '#c4552e'],
      [0.36, '#e9c14e'],
    ] as const) {
      const m = tint(half(), c);
      m.scale.set(k, k, 1);
      // плоскость содержит ось и смотрит внутрь выреза
      m.rotation.y = Math.PI + a;
      const n = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)).multiplyScalar(flip ? 1 : -1);
      m.position.copy(n.multiplyScalar(0.0012 * (1 - k) * 8 + 0.0005));
      if (flip) {
        const geo = m.geometry,
          ix = geo.index!;
        for (let i = 0; i < ix.count; i += 3) {
          const t = ix.getX(i);
          ix.setX(i, ix.getX(i + 1));
          ix.setX(i + 1, t);
        }
        geo.computeVertexNormals();
      }
      inner.add(m);
    }
  inner.rotation.set(0, 1.62, 0);
  const tilt = group(inner, mesh(cyl(0.008, 0.008, r * 2 + 0.1, 8), mats.brass));
  tilt.rotation.z = -0.38;
  tilt.position.y = 0.92;
  g.add(tilt, mesh(new THREE.TorusGeometry(r + 0.035, 0.012, 6, 40, Math.PI * 1.15), mats.brass, 0, 0.92, 0, 0, 0, -HALF - 0.62));
  g.add(
    mesh(new THREE.TorusGeometry(r + 0.07, 0.024, 6, 40), mats.oak, 0, 0.86, 0, HALF),
    mesh(
      lathe(
        [
          [0.025, 0],
          [0.05, 0.05],
          [0.03, 0.14],
          [0.045, 0.26],
          [0.025, 0.36],
          [0.03, 0.42],
        ],
        18,
      ),
      mats.oak,
      0,
      0.16,
      0,
    ),
  );
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5,
      c = Math.cos(a),
      q = Math.sin(a);
    g.add(
      mesh(caps(0.02, 0.3), mats.oak, c * 0.14, 0.1, q * 0.14, q * 1.1, 0, -c * 1.1),
      mesh(caps(0.017, 0.44), mats.oak, c * 0.2, 0.65, q * 0.2, q * 0.62, 0, -c * 0.62),
    );
  }
  g.position.set(2.5, 0, -2.95);
  stat.add(g);
  stat.add(spot(2.5, -2.95, 0.95, 0.95));
  hitBox(root, 0.66, 0.8, 0.66, { type: 'decor:globe', label: 'Глобус' }, 2.5, 0.92, -2.95);
}

/** Стул для авторов: передние ножки подпилены, спинка с шипом сомнений. */
export function chair({ mats, atlas, root, stat }: Ctx): void {
  const g = group(
    mesh(worldUV(bar(0.46, 0.035, 0.44), 0.9), mats.oak, 0, 0.4, 0, 0.16),
    gloss(bar(0.38, 0.03, 0.36, 0.014), '#7e1a1c', 0, 0.425, 0, 0.16),
  );
  for (const s of [-1, 1])
    g.add(
      mesh(worldUV(bar(0.04, 0.36, 0.04), 0.9), mats.oak, s * 0.19, 0.18, 0.18),
      mesh(worldUV(bar(0.04, 1.0, 0.04), 0.9), mats.oak, s * 0.19, 0.5, -0.2),
      mesh(ball(0.028, 10, 8), mats.brass, s * 0.19, 1.02, -0.2),
    );
  for (const y of [0.6, 0.76, 0.92]) g.add(mesh(worldUV(bar(0.36, 0.07, 0.022), 0.9), mats.oak, 0, y, -0.2));
  g.add(tint(cyl(0.004, 0.004, 0.42, 5), '#8e1c18', 0, 0.8, -0.165, 0, 0, HALF), atlas.plane('sit', 0.32, 0.104, 0, 0.74, -0.158));
  g.position.set(-2.62, 0, 0.42);
  g.rotation.y = HALF - 0.25;
  stat.add(g);
  stat.add(spot(-2.6, 0.42, 0.85, 0.85));
  hitBox(root, 0.6, 1.0, 0.6, { type: 'decor:chair', label: 'Стул для авторов' }, -2.62, 0.5, 0.42);
}

export function ficus({ root, stat }: Ctx): void {
  const g = group(
    gloss(
      lathe(
        [
          [0, 0],
          [0.13, 0],
          [0.175, 0.28],
          [0.19, 0.29],
          [0.19, 0.33],
          [0.165, 0.33],
          [0.155, 0.27],
          [0, 0.27],
        ],
        26,
      ),
      '#8c3522',
    ),
    tint(cyl(0.015, 0.024, 0.95, 8), '#4a3524', 0, 0.74, 0),
  );
  const leaf = new THREE.SphereGeometry(0.1, 9, 5);
  for (let i = 0; i < 20; i++) {
    const a = i * 2.4,
      y = 0.5 + i * 0.04,
      m = gloss(leaf.clone(), ['#2f6a35', '#3d7a3e', '#28592f'][i % 3]!, Math.cos(a) * 0.15, y, Math.sin(a) * 0.15);
    m.scale.set(1.4 - i * 0.02, 0.1, 0.66 - i * 0.008);
    m.rotation.set(0, -a, 0.6 - (i % 3) * 0.2);
    g.add(m);
  }
  // пара опавших листьев: фикус переживает
  for (const [x, z, r] of [
    [0.26, 0.2, 0.4],
    [-0.12, 0.32, 1.7],
  ] as const) {
    const m = gloss(leaf.clone(), '#a9842f', x, 0.012, z, 0, r);
    m.scale.set(0.9, 0.07, 0.42);
    g.add(m);
  }
  g.position.set(1.58, 0, BACK + 0.42);
  stat.add(g);
  stat.add(spot(1.58, BACK + 0.42, 0.7, 0.7));
  hitBox(root, 0.5, 1.2, 0.5, { type: 'decor:plant', label: 'Фикус' }, 1.58, 0.68, BACK + 0.42);
}

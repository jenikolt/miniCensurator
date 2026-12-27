// Камин, где рукописи не горят, корзина с черновиками и клетка с молчащей канарейкой.
import * as THREE from 'three';
import { ball, canvasTex, cyl, group, hitBox, lathe, mesh } from '../kit.ts';
import { spot, type Ctx } from './furniture.ts';
import { bar, flat, fuse, gloss, molding, onWall, tint } from './parts.ts';
import { W } from './plan.ts';

const HALF = Math.PI / 2;

/** Возвращает мерцание углей. */
export function hearth({ mats, atlas, root, stat }: Ctx): (t: number) => void {
  const stone = '#cdbf9f',
    vein = '#b9a985',
    z = -1.75,
    g = group();
  g.add(gloss(bar(1.74, 0.05, 0.66, 0.012), '#33413c', 0, 0.025, 0.33));
  for (const s of [-1, 1])
    g.add(
      gloss(bar(0.24, 0.9, 0.3, 0.012), stone, s * 0.62, 0.5, 0.17),
      gloss(bar(0.15, 0.68, 0.03, 0.012), vein, s * 0.62, 0.5, 0.325),
      gloss(bar(0.28, 0.08, 0.34, 0.012), stone, s * 0.62, 0.09, 0.18),
      gloss(bar(0.28, 0.06, 0.34, 0.012), stone, s * 0.62, 0.93, 0.18),
    );
  g.add(
    gloss(bar(1.5, 0.2, 0.31, 0.012), stone, 0, 1.04, 0.17),
    gloss(
      molding(
        [
          [0, 0],
          [0.02, 0],
          [0.03, 0.03],
          [0.07, 0.05],
          [0.07, 0.07],
          [0, 0.07],
        ],
        1.56,
      ),
      stone,
      0,
      1.1,
      0.32,
    ),
    gloss(bar(1.74, 0.05, 0.46, 0.014), stone, 0, 1.19, 0.21),
    mesh(bar(0.86, 0.13, 0.012), mats.brass, 0, 1.04, 0.33),
    atlas.plane('burn', 0.82, 0.112, 0, 1.04, 0.3372),
  );
  // топка: чёрная коробка и кирпичный ободок
  g.add(
    tint(new THREE.BoxGeometry(1.02, 0.9, 0.02), '#1c1210', 0, 0.49, 0.095),
    tint(new THREE.BoxGeometry(0.02, 0.9, 0.2), '#2a1a15', -0.5, 0.49, 0.2),
    tint(new THREE.BoxGeometry(0.02, 0.9, 0.2), '#2a1a15', 0.5, 0.49, 0.2),
  );
  for (let i = 0; i < 7; i++)
    for (const s of [-1, 1])
      g.add(
        tint(
          bar(0.1, 0.105, 0.05, 0.007),
          ['#7a3a28', '#8a4630', '#6b3123'][(i + (s > 0 ? 1 : 0)) % 3]!,
          s * 0.455,
          0.106 + i * 0.112,
          0.265,
        ),
      );
  for (let i = 0; i < 9; i++)
    g.add(tint(bar(0.105, 0.11, 0.05, 0.007), ['#8a4630', '#6b3123', '#7a3a28'][i % 3]!, -0.45 + i * 0.1125, 0.882, 0.265));
  // решётка
  for (let i = 0; i < 9; i++)
    g.add(
      gloss(cyl(0.007, 0.007, 0.2, 6), '#17161a', -0.32 + i * 0.08, 0.15, 0.33),
      gloss(ball(0.012, 6, 5), '#17161a', -0.32 + i * 0.08, 0.255, 0.33),
    );
  for (const y of [0.075, 0.22]) g.add(gloss(bar(0.7, 0.014, 0.014), '#17161a', 0, y, 0.33));
  // угли — самосвечение, без источника света
  const ember = new THREE.MeshStandardMaterial({
    color: '#2a0f08',
    emissive: '#ff4208',
    emissiveIntensity: 1.1,
    roughness: 1,
    flatShading: true,
  });
  const coals = group();
  for (let i = 0; i < 26; i++) {
    const m = mesh(
      new THREE.IcosahedronGeometry(0.03 + (i % 4) * 0.008, 0),
      i % 3 ? ember : mats.dark,
      Math.sin(i * 2.3) * 0.3,
      0.075 + (i % 3) * 0.022,
      0.21 + Math.cos(i * 3.7) * 0.06,
      i,
      i * 2,
      0,
    );
    coals.add(m);
  }
  g.add(coals);
  // целёхонькие рукописи
  for (const [x, y, q, r, t] of [
    [-0.2, 0.215, 0.22, 0.18, -0.25],
    [0.02, 0.24, 0.2, -0.12, -0.1],
    [0.21, 0.21, 0.23, -0.34, -0.3],
    [0.1, 0.2, 0.26, 0.3, -0.4],
  ] as const)
    g.add(atlas.plane('page', 0.17, 0.225, x, y, q, t, 0, r));
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.98, 0.72),
    new THREE.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      map: canvasTex(64, 64, (c, w, h) => {
        const k = c.createRadialGradient(32, 58, 2, 32, 54, 40);
        k.addColorStop(0, 'rgba(255,120,40,.85)');
        k.addColorStop(0.5, 'rgba(200,60,15,.3)');
        k.addColorStop(1, 'rgba(120,20,0,0)');
        c.fillStyle = k;
        c.fillRect(0, 0, w, h);
      }),
    }),
  );
  glow.position.set(0, 0.41, 0.3);
  const live = onWall(group(glow), 'right', z, 0, 0);
  root.add(live);
  // каминная полка: подсвечники и кубок
  for (const s of [-1, 1]) {
    g.add(
      mesh(
        lathe(
          [
            [0, 0],
            [0.05, 0],
            [0.045, 0.015],
            [0.014, 0.03],
            [0.02, 0.09],
            [0.012, 0.13],
            [0.03, 0.15],
            [0.03, 0.165],
            [0, 0.165],
          ],
          16,
        ),
        mats.brass,
        s * 0.72,
        1.215,
        0.2,
      ),
      tint(cyl(0.013, 0.014, s < 0 ? 0.13 : 0.07, 10), '#efe6cc', s * 0.72, 1.38 + (s < 0 ? 0.065 : 0.035), 0.2),
    );
  }
  g.add(
    mesh(
      lathe(
        [
          [0, 0],
          [0.05, 0],
          [0.05, 0.015],
          [0.015, 0.03],
          [0.012, 0.07],
          [0.05, 0.1],
          [0.07, 0.17],
          [0.072, 0.2],
          [0.062, 0.2],
          [0.04, 0.11],
          [0, 0.1],
        ],
        20,
      ),
      mats.gold,
      0.45,
      1.215,
      0.21,
    ),
    mesh(new THREE.TorusGeometry(0.035, 0.006, 6, 14), mats.gold, 0.375, 1.365, 0.21),
    mesh(new THREE.TorusGeometry(0.035, 0.006, 6, 14), mats.gold, 0.525, 1.365, 0.21),
  );
  onWall(g, 'right', z, 0, 0);
  stat.add(g);
  stat.add(spot(W - 0.5, z, 1.5, 2.3));
  hitBox(root, 0.5, 1.15, 1.5, { type: 'decor:hearth', label: 'Камин' }, W - 0.25, 0.58, z);
  hitBox(root, 0.3, 0.25, 0.3, { type: 'decor:cup', label: 'Кубок' }, W - 0.21, 1.33, z + 0.45);
  const mat = glow.material;
  return t => {
    const f = 0.72 + 0.16 * Math.sin(t * 2.1) + 0.08 * Math.sin(t * 5.3 + 1) + 0.04 * Math.sin(t * 13.7);
    ember.emissiveIntensity = 1.25 * f;
    mat.opacity = f;
  };
}

/** Корзина: мятые листы и свитки ждут печки. */
export function basket({ atlas, root, stat }: Ctx): void {
  const g = group(
    tint(new THREE.CylinderGeometry(0.2, 0.15, 0.36, 18, 1, true), '#8a6234', 0, 0.185, 0),
    tint(cyl(0.15, 0.15, 0.02, 18), '#5b3d1e', 0, 0.012, 0),
  );
  g.add(tint(new THREE.CylinderGeometry(0.15, 0.19, 0.01, 18), '#3a2614', 0, 0.27, 0));
  for (let k = 0; k < 6; k++)
    g.add(tint(new THREE.TorusGeometry(0.157 + k * 0.0085, 0.011, 5, 22), k % 2 ? '#a97f48' : '#6f4c26', 0, 0.035 + k * 0.066, 0, HALF));
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.add(
      tint(
        cyl(0.007, 0.007, 0.37, 5),
        '#a97f48',
        Math.cos(a) * 0.181,
        0.19,
        Math.sin(a) * 0.181,
        Math.sin(a) * 0.137,
        0,
        -Math.cos(a) * 0.137,
      ),
    );
  }
  const wad = (x: number, y: number, z: number, r: number, i: number) => {
    const b = new THREE.IcosahedronGeometry(r, 1),
      p = b.attributes.position!;
    for (let k = 0; k < p.count; k++) {
      const q = 0.82 + 0.26 * Math.abs(Math.sin(p.getX(k) * 190 + p.getY(k) * 270 + p.getZ(k) * 230 + i));
      p.setXYZ(k, p.getX(k) * q, p.getY(k) * q, p.getZ(k) * q);
    }
    b.computeVertexNormals();
    return tint(b, i % 3 ? '#efe6d0' : '#e2d3ae', x, y, z, i, i * 2, 0);
  };
  for (let i = 0; i < 12; i++)
    g.add(
      wad(
        Math.cos(i * 2.4) * 0.028 * Math.sqrt(i) * 1.3,
        0.32 + (i < 6 ? 0.07 : 0.015),
        Math.sin(i * 2.4) * 0.028 * Math.sqrt(i) * 1.3,
        0.05,
        i,
      ),
    );
  g.add(wad(0.3, 0.045, 0.16, 0.05, 20), wad(-0.24, 0.042, 0.24, 0.045, 21));
  for (const [x, r] of [
    [0.09, -0.3],
    [-0.08, 0.35],
  ] as const) {
    const m = mesh(
      atlas.fit(new THREE.CylinderGeometry(0.022, 0.022, 0.42, 12, 1, true), 'page'),
      atlas.material,
      x,
      0.44,
      -0.03,
      0.1,
      0,
      r,
    );
    g.add(m, tint(cyl(0.021, 0.021, 0.41, 12), '#cbb98e', x, 0.44, -0.03, 0.1, 0, r));
  }
  g.position.set(W - 0.42, 0, -0.62);
  stat.add(g);
  stat.add(spot(W - 0.42, -0.62, 0.72, 0.72));
  hitBox(root, 0.5, 0.66, 0.5, { type: 'decor:basket', label: 'Корзина рукописей' }, W - 0.42, 0.33, -0.62);
}

/** Клетка на стойке. Возвращает моргание и лёгкое качание канарейки. */
export function cage({ mats, atlas, root, stat }: Ctx): (t: number) => void {
  const X = -2.52,
    Z = -0.38,
    Y = 1.08,
    g = group(
      mesh(
        lathe(
          [
            [0, 0],
            [0.17, 0],
            [0.16, 0.02],
            [0.04, 0.05],
            [0.015, 0.09],
          ],
          24,
        ),
        mats.brass,
      ),
      mesh(cyl(0.013, 0.015, 1.9, 10), mats.brass, -0.2, 1.0, 0),
    );
  g.children[0]!.position.x = -0.2;
  g.add(
    mesh(new THREE.TorusGeometry(0.1, 0.012, 6, 18, Math.PI), mats.brass, -0.1, 1.94, 0),
    mesh(cyl(0.004, 0.004, 0.22, 5), mats.brass, 0, 1.83, 0),
  );
  const c = group(
    mesh(cyl(0.185, 0.185, 0.035, 28), mats.brass, 0, 0, 0),
    mesh(new THREE.TorusGeometry(0.185, 0.007, 5, 32), mats.brass, 0, 0.36, 0, HALF),
    mesh(ball(0.02, 10, 8), mats.brass, 0, 0.635, 0),
  );
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2,
      x = Math.cos(a),
      z = Math.sin(a),
      P = (r: number, y: number) => new THREE.Vector3(x * r, y, z * r);
    c.add(
      mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([P(0.18, 0), P(0.182, 0.2), P(0.18, 0.4), P(0.14, 0.54), P(0.06, 0.61), P(0, 0.625)]),
          14,
          0.0033,
          4,
        ),
        mats.brass,
      ),
    );
  }
  c.add(tint(cyl(0.007, 0.007, 0.3, 8), '#8a6234', 0, 0.17, 0, 0, 0, HALF), atlas.plane('silent', 0.2, 0.063, 0.19, 0.02, 0, 0, HALF));
  c.position.y = Y;
  g.add(c);
  g.position.set(X, 0, Z);
  g.rotation.y = -0.45;
  stat.add(g);
  stat.add(spot(X - 0.18, Z - 0.09, 0.6, 0.6));

  // птица: клюв заклеен полоской
  const bird = group();
  const body = gloss(ball(0.062, 16, 12), '#e8b92e', 0, 0, 0, 0, 0, 0.5);
  body.scale.set(0.82, 1.15, 0.82);
  const wing = (s: number) => {
    const m = gloss(ball(0.045, 12, 8), '#c9921c', -0.008, -0.002, s * 0.04, 0, 0, 0.62);
    m.scale.set(0.62, 1.25, 0.4);
    return m;
  };
  bird.add(
    body,
    wing(1),
    wing(-1),
    gloss(ball(0.041, 14, 10), '#f0c63c', 0.03, 0.082, 0),
    gloss(new THREE.ConeGeometry(0.013, 0.032, 8), '#d9762a', 0.079, 0.08, 0, 0, 0, -HALF),
    gloss(bar(0.014, 0.032, 0.034, 0.004), '#efe6cc', 0.078, 0.08, 0),
    gloss(bar(0.09, 0.008, 0.03), '#a9771f', -0.062, -0.068, 0, 0, 0, 0.85),
  );
  for (const s of [-1, 1]) bird.add(gloss(cyl(0.003, 0.003, 0.03, 5), '#d9762a', 0.005, -0.07, s * 0.018));
  bird.children.forEach(m => (m.castShadow = false));
  fuse(bird);
  const eyes = group();
  for (const s of [-1, 1]) eyes.add(gloss(ball(0.0085, 8, 6), '#120d0a', 0.05, 0.092, s * 0.032));
  fuse(eyes);
  const holder = group(bird, eyes);
  holder.position.set(X, Y + 0.255, Z);
  holder.rotation.y = -0.55;
  root.add(flat(holder));
  hitBox(root, 0.42, 0.7, 0.42, { type: 'decor:canary', label: 'Канарейка' }, X, Y + 0.3, Z);
  return t => {
    const k = t % 5.2;
    eyes.scale.y = k < 0.14 || (k > 0.34 && k < 0.46) ? 0.12 : 1;
    eyes.position.y = eyes.scale.y < 1 ? 0.081 : 0;
    holder.rotation.y = -0.55 + Math.sin(t * 0.43) * 0.35;
    holder.position.y = Y + 0.255 + Math.sin(t * 1.7) * 0.0025;
  };
}

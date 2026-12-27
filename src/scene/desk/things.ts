// Рабочие предметы стола: лотки, телефон, лампа, звонок, чернильница, чай, обед.
import * as THREE from 'three';
import { contact, type Mats } from '../materials.ts';
import { ball, caps, cyl, group, lathe, mesh, worldUV } from '../kit.ts';
import type { Atlas } from '../room/atlas.ts';
import { bar, castOnly, flat, fuse, gloss, tint } from '../room/parts.ts';

const HALF = Math.PI / 2;

export function tray(mats: Mats, atlas: Atlas, label: 'in' | 'out'): THREE.Group {
  const w = 0.34,
    d = 0.47,
    wood = (a: number, b: number, c: number) => worldUV(bar(a, b, c, 0.004), 1.5),
    g = group(contact(w, d, 0, 0.0015, 0), mesh(wood(w, 0.012, d), mats.oak, 0, 0.006, 0));
  for (const s of [-1, 1]) {
    g.add(mesh(wood(0.012, 0.055, d), mats.oak, (s * w) / 2, 0.028, 0));
    for (const q of [-1, 1]) g.add(mesh(bar(0.024, 0.02, 0.024, 0.003), mats.brass, (s * w) / 2, 0.049, (q * d) / 2));
  }
  g.add(
    mesh(wood(w, 0.055, 0.012), mats.oak, 0, 0.028, -d / 2),
    mesh(wood(w, 0.045, 0.012), mats.oak, 0, 0.0225, d / 2),
    mesh(bar(0.218, 0.044, 0.005, 0.002), mats.brass, 0, 0.024, d / 2 + 0.008),
    atlas.plane('' + label, 0.206, 0.0376, 0, 0.024, d / 2 + 0.0112),
  );
  return g;
}

export function phone(mats: Mats): { root: THREE.Group; handset: THREE.Group } {
  const skin = mats.enamel;
  const g = group(
    contact(0.19, 0.19, 0, 0.0015, 0),
    mesh(
      lathe(
        [
          [0, 0],
          [0.12, 0],
          [0.122, 0.006],
          [0.12, 0.02],
          [0.095, 0.06],
          [0.06, 0.092],
          [0, 0.094],
        ],
        4,
      ),
      skin,
      0,
      0,
      0,
      0,
      Math.PI / 4,
    ),
    mesh(
      lathe(
        [
          [0.124, 0.004],
          [0.126, 0.007],
          [0.123, 0.011],
        ],
        4,
      ),
      mats.brass,
      0,
      0,
      0,
      0,
      Math.PI / 4,
    ),
  );
  const dial = group(
    mesh(cyl(0.052, 0.056, 0.012), mats.brass),
    gloss(cyl(0.045, 0.045, 0.014, 28), '#efe9da'),
    mesh(new THREE.TorusGeometry(0.0375, 0.0085, 6, 32), mats.brass, 0, 0.0065, 0, HALF),
    gloss(cyl(0.022, 0.024, 0.018, 24), '#a3201d'),
  );
  for (let i = 0; i < 10; i++) {
    const a = 0.5 + i * 0.52;
    dial.add(gloss(cyl(0.0068, 0.0068, 0.016, 10), '#17161a', Math.cos(a) * 0.0375, 0.0068, Math.sin(a) * 0.0375));
  }
  dial.position.set(0, 0.062, 0.062);
  dial.rotation.x = 0.82;
  g.add(dial);
  for (const s of [-1, 1]) {
    g.add(mesh(bar(0.02, 0.035, 0.05), mats.brass, s * 0.045, 0.105, -0.012));
    for (const q of [-1, 1]) g.add(mesh(caps(0.004, 0.022), mats.brass, s * 0.045, 0.125, -0.012 + q * 0.026));
  }
  // витой провод
  const pts = Array.from({ length: 90 }, (_, i) => {
    const t = i / 89,
      a = i * 1.1;
    return new THREE.Vector3(-0.1 - t * 0.02 + Math.cos(a) * 0.008, 0.012 + Math.sin(a) * 0.008, 0.05 - t * 0.17);
  });
  g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 180, 0.0028, 4), skin));
  fuse(castOnly(g, [skin]));
  const h = group(mesh(caps(0.014, 0.15), skin, 0, 0.022, 0, 0, 0, HALF));
  for (const s of [-1, 1])
    h.add(
      mesh(cyl(0.024, 0.033, 0.036, 24), skin, s * 0.092, 0.002, 0, 0, 0, s * 0.25),
      mesh(cyl(0.034, 0.034, 0.006, 24), mats.brass, s * 0.096, -0.015, 0, 0, 0, s * 0.25),
      mesh(cyl(0.0155, 0.0155, 0.008, 16), mats.brass, s * 0.055, 0.022, 0, 0, 0, HALF),
    );
  fuse(castOnly(h, [skin]));
  h.position.set(0, 0.132, -0.012);
  g.add(h);
  return { root: g, handset: h };
}

export function lampModel(mats: Mats): { stand: THREE.Group; root: THREE.Group; shade: THREE.MeshStandardMaterial; bulb: THREE.Mesh } {
  const g = group(
    contact(0.15, 0.15, 0, 0.0015, 0),
    mesh(
      lathe(
        [
          [0, 0],
          [0.085, 0],
          [0.087, 0.006],
          [0.083, 0.013],
          [0.06, 0.017],
          [0.056, 0.023],
          [0.028, 0.03],
          [0.018, 0.042],
          [0.011, 0.05],
          [0.011, 0.16],
          [0.019, 0.17],
          [0.019, 0.18],
          [0.011, 0.19],
          [0.011, 0.402],
          [0.017, 0.406],
          [0.012, 0.42],
          [0, 0.424],
        ],
        28,
      ),
      mats.brass,
    ),
  );
  // торцы абажура, цепочка выключателя
  const TILT = -0.42; // передний край приподнят: видно лампу
  for (const s of [-1, 1])
    g.add(
      mesh(new THREE.CylinderGeometry(0.0785, 0.0785, 0.006, 20, 1, false, TILT, Math.PI), mats.brass, s * 0.151, 0.325, 0, 0, 0, HALF),
    );
  g.add(mesh(cyl(0.006, 0.006, 0.3, 8), mats.brass, 0, 0.325, 0, 0, 0, HALF));
  for (let i = 0; i < 8; i++) g.add(mesh(ball(0.0042, 6, 5), mats.brass, 0.06, 0.315 - i * 0.0105, 0.045));
  g.add(mesh(ball(0.009, 8, 6), mats.brass, 0.06, 0.226, 0.045));
  const shade = new THREE.MeshStandardMaterial({
    color: '#1f8a55',
    emissive: '#1c7a45',
    emissiveIntensity: 0.7,
    roughness: 0.15,
    side: THREE.DoubleSide,
  });
  const s = mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.3, 24, 1, true, TILT, Math.PI), shade, 0, 0.325, 0, 0, 0, HALF);
  s.castShadow = false;
  const bulb = mesh(caps(0.016, 0.16), new THREE.MeshBasicMaterial({ color: '#ffeec4' }), 0, 0.332, 0.018, 0, 0, HALF);
  bulb.castShadow = false;
  return { stand: g, root: group(s, bulb), shade, bulb };
}

export const bellModel = (mats: Mats) =>
  group(
    ...[
      contact(0.09, 0.09, 0, 0.0015, 0),
      gloss(
        lathe(
          [
            [0, 0],
            [0.05, 0],
            [0.051, 0.006],
            [0.046, 0.013],
            [0, 0.013],
          ],
          28,
        ),
        '#17161a',
      ),
      mesh(
        lathe(
          [
            [0.043, 0.013],
            [0.044, 0.017],
            [0.04, 0.028],
            [0.031, 0.043],
            [0.018, 0.053],
            [0, 0.056],
          ],
          28,
        ),
        mats.brass,
      ),
      mesh(
        lathe(
          [
            [0.006, 0.055],
            [0.006, 0.063],
            [0.011, 0.065],
            [0.011, 0.07],
            [0, 0.073],
          ],
          14,
        ),
        mats.brass,
      ),
    ],
  );

/** Чернильный прибор: два стакана, перо и пресс-папье. */
export const inkSet = (mats: Mats) => {
  const g = group(
    contact(0.2, 0.1, 0, 0.0015, 0),
    gloss(bar(0.2, 0.018, 0.1), '#17161a', 0, 0.009, 0),
    mesh(bar(0.204, 0.004, 0.104, 0.0015), mats.brass, 0, 0.005, 0),
  );
  for (const [x, c] of [
    [-0.05, '#1a1a3a'],
    [0.05, '#a3201d'],
  ] as const)
    g.add(
      gloss(cyl(0.022, 0.026, 0.03, 20), c, x, 0.034, 0),
      mesh(cyl(0.026, 0.03, 0.045, 20), mats.glass, x, 0.04, 0),
      mesh(
        lathe(
          [
            [0.027, 0.062],
            [0.029, 0.066],
            [0.027, 0.071],
            [0.021, 0.071],
          ],
          20,
        ),
        mats.brass,
        x,
        0,
        0,
      ),
    );
  g.add(
    tint(cyl(0.0022, 0.0045, 0.15, 6), '#efe6cc', 0.074, 0.116, 0.003, 0.1, 0, -0.4),
    tint(new THREE.ConeGeometry(0.016, 0.12, 5), '#7e1a1c', 0.106, 0.186, 0.009, 0.1, 0, -0.4),
  );
  g.children.at(-1)!.scale.z = 0.18;
  return g;
};

export function tea(mats: Mats): THREE.Group {
  const g = group(
    contact(0.08, 0.08, 0, 0.0015, 0),
    gloss(cyl(0.032, 0.031, 0.072, 24), '#7a2c0a', 0, 0.044, 0),
    mesh(cyl(0.036, 0.034, 0.1, 24), mats.glass, 0, 0.057, 0),
    mesh(
      lathe(
        [
          [0, 0],
          [0.044, 0],
          [0.044, 0.004],
          [0.037, 0.008],
          [0.037, 0.05],
          [0.041, 0.056],
          [0.0385, 0.061],
          [0.0365, 0.056],
        ],
        28,
      ),
      mats.brass,
    ),
    mesh(new THREE.TorusGeometry(0.024, 0.005, 8, 20), mats.brass, 0.052, 0.034, 0),
    mesh(cyl(0.0022, 0.0022, 0.13, 6), mats.brass, 0.01, 0.092, 0, 0, 0, -0.3),
    tint(cyl(0.02, 0.02, 0.004, 16), '#e8c33a', -0.012, 0.082, 0.004, 0.3), // лимон
  );
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    g.add(mesh(ball(0.0045, 6, 5), mats.brass, Math.cos(a) * 0.0375, 0.03, Math.sin(a) * 0.0375));
  }
  return g;
}

export function lunchPlate(mats: Mats): { root: THREE.Group; pie: THREE.Group } {
  const plate = fuse(
    flat(
      group(
        contact(0.13, 0.13, 0, 0.0015, 0),
        mesh(
          lathe(
            [
              [0, 0],
              [0.05, 0],
              [0.085, 0.012],
              [0.082, 0.015],
              [0.05, 0.005],
              [0, 0.005],
            ],
            36,
          ),
          mats.enamelWhite,
        ),
        tint(new THREE.TorusGeometry(0.0805, 0.0016, 4, 40), '#1f4e39', 0, 0.0142, 0, HALF),
      ),
    ),
  );
  const crust = tint(caps(0.028, 0.06), '#c98235', 0, 0.03, 0, 0, 0.5, HALF);
  const pie = group(crust);
  for (let i = 0; i < 5; i++)
    pie.add(
      tint(
        new THREE.TorusGeometry(0.0275, 0.0025, 4, 10, Math.PI),
        '#e0a558',
        (i - 2) * 0.016 * Math.cos(0.5),
        0.031,
        -(i - 2) * 0.016 * Math.sin(0.5),
        0,
        0.5 + HALF,
        0,
      ),
    );
  fuse(flat(pie));
  pie.scale.set(1, 1, 1.25);
  plate.add(pie);
  return { root: plate, pie };
}

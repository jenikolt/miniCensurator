// Печати и подставки. Спецпечать — вещь особой важности: бархат, латунь, сургуч.
import * as THREE from 'three';
import type { Shape } from '../../types.ts';
import { contact, type Mats } from '../materials.ts';
import { ball, box, cyl, group, lathe, mesh } from '../kit.ts';
import type { Atlas } from '../room/atlas.ts';
import { bar, castOnly, flat, fuse, gloss, satin, tint } from '../room/parts.ts';

export const LABEL: Record<Shape, string> = {
  round: 'Круглая печать',
  square: 'Квадратная печать',
  triangle: 'Треугольная печать',
  pass: 'Спецпечать «Пропустить»',
  approve: 'Печать «Одобрено»',
};
const INK: Record<Shape, string> = { round: '#5a2a9c', square: '#c01f1f', triangle: '#1c4fa3', pass: '#d0660a', approve: '#177a3b' };
const EIGHTH = Math.PI / 8;

const knob = (k = 1): [number, number][] =>
  (
    [
      [0, 0.034],
      [0.026, 0.036],
      [0.022, 0.046],
      [0.011, 0.062],
      [0.012, 0.078],
      [0.024, 0.098],
      [0.026, 0.112],
      [0.017, 0.127],
      [0, 0.131],
    ] as [number, number][]
  ).map(([r, y]) => [r * k, y]);

/** Восьмигранная, крупнее прочих: обод, шейка, шишка с кольцом и сургучная печать на шнуре. */
function passStamp(mats: Mats): THREE.Object3D[] {
  const R = 0.074,
    dark = '#3a1a10';
  const parts: THREE.Object3D[] = [
    gloss(cyl(R * 0.94, R * 0.94, 0.012, 8), INK.pass, 0, 0.006, 0, 0, EIGHTH),
    mesh(cyl(R * 1.05, R * 1.05, 0.009, 8), mats.brass, 0, 0.0155, 0, 0, EIGHTH),
    gloss(cyl(R * 0.98, R, 0.022, 8), dark, 0, 0.03, 0, 0, EIGHTH),
    mesh(cyl(R * 0.72, R * 1.0, 0.008, 8), mats.brass, 0, 0.0445, 0, 0, EIGHTH),
    gloss(
      lathe(
        [
          [0.03, 0.046],
          [0.027, 0.056],
          [0.0135, 0.07],
          [0.014, 0.088],
          [0.025, 0.106],
          [0.03, 0.124],
          [0.026, 0.142],
          [0.014, 0.15],
        ],
        8,
      ),
      dark,
      0,
      0,
      0,
      0,
      EIGHTH,
    ),
    mesh(cyl(0.0165, 0.0165, 0.008, 20), mats.brass, 0, 0.076, 0),
    mesh(
      lathe(
        [
          [0.017, 0.146],
          [0.02, 0.152],
          [0.01, 0.16],
          [0.014, 0.17],
          [0.009, 0.182],
          [0, 0.185],
        ],
        16,
      ),
      mats.brass,
    ),
  ];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    parts.push(mesh(ball(0.0045, 8, 6), mats.brass, Math.cos(a) * R * 0.925, 0.03, Math.sin(a) * R * 0.925));
  }
  // сургуч на красном шнуре
  const cord = new THREE.CatmullRomCurve3(
    [
      [0.004, 0.082, 0.019],
      [-0.024, 0.075, 0.04],
      [-0.05, 0.05, 0.062],
      [-0.056, 0.03, 0.077],
    ].map(p => new THREE.Vector3(...(p as [number, number, number]))),
  );
  parts.push(
    gloss(new THREE.TorusGeometry(0.0175, 0.0032, 6, 18), '#b3231d', 0, 0.083, 0, Math.PI / 2),
    gloss(new THREE.TubeGeometry(cord, 14, 0.0028, 5), '#b3231d'),
    gloss(cyl(0.02, 0.022, 0.008, 14), '#a3201d', -0.056, 0.022, 0.08, Math.PI / 2 - 0.12),
    gloss(new THREE.TorusGeometry(0.012, 0.0022, 5, 16), '#7e1512', -0.056, 0.022, 0.0845, -0.12),
  );
  return parts;
}

/** Печать: начало координат — центр резинки снизу. */
export function createStamp(shape: Shape, mats: Mats): THREE.Group {
  const g = group();
  if (shape === 'pass') g.add(...passStamp(mats));
  else {
    const wood = shape === 'approve' ? mats.green : mats.desk;
    if (shape === 'square') g.add(gloss(box(0.092, 0.01, 0.092), INK.square, 0, 0.005, 0), mesh(box(0.1, 0.026, 0.1), wood, 0, 0.023, 0));
    else {
      const [r, n] = ({ round: [0.052, 40], triangle: [0.068, 3], approve: [0.06, 48] } as const)[shape],
        ry = n === 3 ? Math.PI : 0,
        a = gloss(cyl(r * 0.95, r * 0.95, 0.01, n), INK[shape], 0, 0.005, 0, 0, ry);
      let top: THREE.BufferGeometry = cyl(r, r, 0.026, n);
      if (n === 3) {
        top = top.toNonIndexed(); // грани клина плоские
        top.computeVertexNormals();
      }
      const b = mesh(top, wood, 0, 0.023, 0, 0, ry);
      if (shape === 'approve') a.scale.z = b.scale.z = 0.72;
      g.add(a, b);
    }
    g.add(mesh(lathe(knob(), 24), shape === 'approve' ? mats.gold : wood), mesh(cyl(0.0125, 0.0125, 0.007, 20), mats.brass, 0, 0.066, 0));
  }
  fuse(shape === 'approve' ? flat(g) : castOnly(g, [shape === 'pass' ? satin : mats.desk]));
  g.userData.shape = shape;
  return g;
}

/** Высота, на которой стоит печать на своей подставке, над сукном. */
export const REST = { plain: 0.017, pass: 0.084 };

/** Общая дощечка трёх обычных печатей: войлочные гнёзда по цвету чернил. */
export function createRack(mats: Mats, step: number): THREE.Group {
  const w = step * 2 + 0.13,
    g = group(mesh(bar(w, 0.014, 0.125, 0.005), mats.oak, 0, 0.007, 0), contact(w, 0.125, 0, 0.0015, 0));
  (['square', 'round', 'triangle'] as const).forEach((s, i) => {
    g.add(tint(cyl(0.056, 0.056, 0.002, 28), { square: '#6b1a1a', round: '#33214f', triangle: '#1d3157' }[s], (i - 1) * step, 0.0148, 0));
  });
  return g;
}

/** Персональный постамент спецпечати: ступени, латунный кант, бархат, наклонная табличка. */
export function createShrine(mats: Mats, atlas: Atlas): THREE.Group {
  const dark = '#3a1a10',
    g = group(
      contact(0.25, 0.2, 0, 0.0015, 0.01),
      gloss(bar(0.25, 0.024, 0.21, 0.005), dark, 0, 0.012, 0.012),
      mesh(bar(0.256, 0.005, 0.216, 0.002), mats.brass, 0, 0.0055, 0.012),
      gloss(bar(0.226, 0.036, 0.16, 0.005), dark, 0, 0.04, -0.01),
      gloss(cyl(0.092, 0.098, 0.018, 8), dark, 0, 0.065, -0.01, 0, EIGHTH),
      mesh(cyl(0.094, 0.094, 0.005, 8), mats.brass, 0, 0.0725, -0.01, 0, EIGHTH),
      mesh(
        lathe(
          [
            [0.086, 0.07],
            [0.0875, 0.075],
            [0.085, 0.081],
            [0.076, 0.0835],
            [0, 0.0835],
          ],
          8,
        ),
        mats.velvet,
        0,
        0,
        -0.01,
        0,
        EIGHTH,
      ),
    );
  for (let i = 0; i < 4; i++) g.add(mesh(ball(0.009, 10, 8), mats.brass, (i % 2 ? 1 : -1) * 0.118, 0.03, i < 2 ? -0.083 : 0.108));
  // табличка наклонена к глазам
  g.add(
    gloss(bar(0.226, 0.052, 0.012, 0.003), dark, 0, 0.0385, 0.0925, -0.6),
    mesh(bar(0.218, 0.0465, 0.006, 0.002), mats.brass, 0, 0.042, 0.097, -0.6),
    atlas.plane('pass', 0.212, 0.0371 + 0.004, 0, 0.0443, 0.1005, -0.6),
  );
  return g;
}

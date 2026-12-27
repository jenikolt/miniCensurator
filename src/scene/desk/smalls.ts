// Мелочи на столе: каждая — с подсказкой и шуткой.
import * as THREE from 'three';
import { contact, type Mats } from '../materials.ts';
import { ball, cyl, group, hitBox, lathe, mesh, type Action } from '../kit.ts';
import type { Atlas } from '../room/atlas.ts';
import { bar, gloss, tint } from '../room/parts.ts';

const HALF = Math.PI / 2;
const sheets = (n: number, w: number, d: number, bg: (i: number) => string) => {
  const g = group(contact(w, d, 0, 0.0015, 0));
  for (let i = 0; i < n; i++)
    g.add(tint(new THREE.BoxGeometry(w, 0.0112, d), bg(i), Math.sin(i * 3) * 0.004, 0.006 + i * 0.0115, 0, 0, Math.sin(i * 5) * 0.09));
  return g;
};

/** Предмет стола: вид уходит в общую склейку, на месте остаётся невидимая цель. */
export interface Item {
  look: THREE.Group;
  at: THREE.Group;
}
export const item = (look: THREE.Group, w: number, h: number, d: number, action: Action, x = 0, y = 0, z = 0): Item => {
  const at = group();
  hitBox(at, w, h, d, action, x, y, z);
  return { look, at };
};

export function createSmalls(mats: Mats, atlas: Atlas) {
  // перекидной календарь: 31 июня
  const calendar = group(
    contact(0.15, 0.1, 0, 0.0015, 0),
    gloss(bar(0.165, 0.014, 0.11, 0.004), '#3a1a10', 0, 0.007, 0),
    gloss(bar(0.15, 0.15, 0.012, 0.004), '#3a1a10', 0, 0.083, -0.014, -0.3),
    tint(bar(0.135, 0.138, 0.012, 0.002), '#e9dfc6', 0, 0.084, -0.005, -0.3),
    atlas.plane('calendar', 0.132, 0.14, 0, 0.0855, 0.0016, -0.3),
  );
  for (const s of [-1, 1]) calendar.add(mesh(new THREE.TorusGeometry(0.012, 0.0022, 5, 14), mats.brass, s * 0.035, 0.153, -0.025, 0, HALF));

  // фото семьи
  const photo = group(
    contact(0.13, 0.07, 0, 0.0015, -0.02),
    mesh(bar(0.146, 0.182, 0.012, 0.004), mats.brass, 0, 0.09, 0, -0.24),
    atlas.plane('photo', 0.12, 0.153, 0, 0.0915, 0.0068, -0.24),
    gloss(bar(0.03, 0.15, 0.006, 0.002), '#241a16', 0, 0.07, -0.052, 0.32),
  );

  const loupe = group(
    contact(0.09, 0.09, 0, 0.0015, 0),
    mesh(new THREE.TorusGeometry(0.046, 0.006, 8, 32), mats.brass, 0, 0.008, 0, HALF),
    mesh(cyl(0.044, 0.044, 0.004, 28), mats.glass, 0, 0.008, 0),
    mesh(cyl(0.006, 0.006, 0.024, 10), mats.brass, 0.062, 0.008, 0, 0, 0, HALF),
    gloss(cyl(0.0095, 0.0075, 0.085, 14), '#3a1a10', 0.112, 0.0095, 0, 0, 0, HALF),
  );

  const scissors = group(contact(0.19, 0.03, 0, 0.0015, 0));
  for (const s of [-1, 1]) {
    const blade = new THREE.Shape(
      [
        [0, -0.0075],
        [0.115, -0.001],
        [0.118, 0.002],
        [0, 0.0075],
        [-0.05, 0.004],
        [-0.05, -0.004],
      ].map(p => new THREE.Vector2(p[0]!, p[1]! * s)),
    );
    const half = group(
      mesh(new THREE.ExtrudeGeometry(blade, { depth: 0.0025, bevelEnabled: false }), mats.chrome, 0, 0.0035 + (s + 1) * 0.0016, 0, -HALF),
      gloss(new THREE.TorusGeometry(0.0205, 0.0052, 6, 20), '#17161a', -0.071, 0.007, s * 0.012, HALF),
    );
    half.rotation.y = s * 0.17;
    scissors.add(half);
  }
  scissors.add(mesh(cyl(0.0055, 0.0055, 0.012, 12), mats.brass, 0, 0.007, 0));

  // красный карандаш, исписан до половины
  const pencil = group(
    contact(0.14, 0.012, 0, 0.0015, 0, 0, 0.015),
    gloss(cyl(0.0068, 0.0068, 0.125, 6), '#b3201d', 0, 0.0068, 0, 0, 0, HALF),
    tint(new THREE.ConeGeometry(0.0066, 0.022, 6), '#e3c08a', -0.0735, 0.0068, 0, 0, 0, HALF),
    tint(new THREE.ConeGeometry(0.0026, 0.0088, 6), '#b3201d', -0.0808, 0.0068, 0, 0, 0, HALF),
    mesh(cyl(0.0071, 0.0071, 0.012, 12), mats.brass, 0.066, 0.0068, 0, 0, 0, HALF),
  );

  const glue = group(
    contact(0.06, 0.06, 0, 0.0015, 0),
    gloss(
      lathe(
        [
          [0, 0],
          [0.034, 0],
          [0.036, 0.006],
          [0.036, 0.062],
          [0.018, 0.08],
          [0.018, 0.086],
          [0, 0.086],
        ],
        24,
      ),
      '#d9cfae',
    ),
    gloss(cyl(0.02, 0.021, 0.026, 18), '#7e1a1c', 0, 0.098, 0),
    gloss(cyl(0.004, 0.004, 0.05, 8), '#3a1a10', 0, 0.134, 0),
    gloss(ball(0.008, 8, 6), '#3a1a10', 0, 0.16, 0),
    mesh(atlas.fit(new THREE.CylinderGeometry(0.0366, 0.0366, 0.046, 16, 1, true, -0.62, 1.24), 'glue'), atlas.material, 0, 0.034, 0),
  );

  const papers = sheets(9, 0.21, 0.29, i => (i % 3 ? '#f1ead9' : '#a3201d'));
  papers.add(tint(bar(0.012, 0.106, 0.31, 0.002), '#7e1a1c', 0, 0.053, 0, 0, 0.03));

  return {
    calendar: item(calendar, 0.18, 0.17, 0.12, { type: 'decor:calendar', label: 'Календарь' }, 0, 0.08, 0),
    photo: item(photo, 0.17, 0.2, 0.1, { type: 'decor:photo', label: 'Семейное фото' }, 0, 0.09, 0),
    loupe: item(loupe, 0.23, 0.05, 0.12, { type: 'decor:loupe', label: 'Лупа' }, 0.04, 0.02, 0),
    scissors: item(scissors, 0.24, 0.05, 0.12, { type: 'decor:scissors', label: 'Ножницы' }, 0, 0.02, 0),
    pencil: item(pencil, 0.19, 0.05, 0.06, { type: 'decor:pencil', label: 'Красный карандаш' }, 0, 0.02, 0),
    glue: item(glue, 0.1, 0.18, 0.1, { type: 'decor:glue', label: 'Корректурный клей' }, 0, 0.08, 0),
    papers: item(papers, 0.25, 0.14, 0.33, { type: 'decor:papers', label: 'Отложенное' }, 0, 0.06, 0),
  };
}

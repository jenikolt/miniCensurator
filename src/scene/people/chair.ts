// Кресло начальника: кожа, гвоздики, дуб. И ноги, на которых всё это держится.
import * as THREE from 'three';
import { ball, bake, box, caps, cyl, group, mesh, worldUV } from '../kit.ts';
import { contact, type Mats } from '../materials.ts';

export function createChair(mats: Mats): THREE.Group {
  const g = group(contact(0.95, 0.95, 0, 0.0015, 1.5)),
    lap = mats.lapel;
  // спинка: пухлая, выше плеч по краям не поднимается
  g.add(mesh(box(1.06, 0.86, 0.13, 0.06), mats.hide, 0, 0.86, 1.94, 0.1));
  g.add(mesh(caps(0.058, 0.96), mats.hide, 0, 1.3, 1.99, 0, 0, Math.PI / 2));
  g.add(mesh(box(1.06, 0.14, 0.86, 0.06), mats.hide, 0, 0.36, 1.44));
  for (const s of [-1, 1]) {
    g.add(mesh(box(0.13, 0.09, 0.62, 0.042), mats.hide, s * 0.71, 0.74, 1.6));
    g.add(mesh(caps(0.058, 0.03), mats.hide, s * 0.71, 0.735, 1.3, 0, 0, Math.PI / 2));
    g.add(mesh(worldUV(box(0.075, 0.075, 0.68, 0.02), 1.5), mats.oak, s * 0.71, 0.665, 1.6));
    g.add(mesh(worldUV(box(0.07, 0.4, 0.07, 0.015), 1.5), mats.oak, s * 0.71, 0.45, 1.32));
    g.add(mesh(worldUV(box(0.07, 0.4, 0.07, 0.015), 1.5), mats.oak, s * 0.71, 0.45, 1.88));
    for (let i = 0; i < 9; i++) g.add(mesh(ball(0.0085, 6, 4), mats.brass, s * 0.778, 0.712, 1.33 + i * 0.068));
    for (let i = 0; i < 4; i++) g.add(mesh(ball(0.0085, 6, 4), mats.brass, s * (0.665 + i * 0.03), 0.712, 1.278));
    // ноги уходят под стол
    g.add(mesh(caps(0.115, 0.62), lap, s * 0.21, 0.5, 0.78, Math.PI / 2 - 0.06), mesh(caps(0.085, 0.34), lap, s * 0.21, 0.27, 0.42));
    g.add(mesh(box(0.11, 0.09, 0.29, 0.04), mats.black, s * 0.22, 0.05, 0.34));
  }
  g.add(mesh(cyl(0.05, 0.05, 0.26), mats.brass, 0, 0.18, 1.44));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    g.add(mesh(worldUV(box(0.05, 0.05, 0.34, 0.015), 1.5), mats.oak, Math.sin(a) * 0.17, 0.07, 1.44 + Math.cos(a) * 0.17, 0, a));
  }
  return bake(g);
}

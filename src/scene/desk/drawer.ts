// Ящик с тем, чем не пользуются: паутина, записка, зелёная подушечка.
import * as THREE from 'three';
import { contact, type Mats } from '../materials.ts';
import { ball, canvasTex, cyl, group, mesh, worldUV } from '../kit.ts';
import type { Atlas } from '../room/atlas.ts';
import { bar, flat, fuse, gloss } from '../room/parts.ts';

const DW = 0.52,
  DD = 0.46,
  DH = 0.13;

const webTex = () =>
  canvasTex(256, 256, (c, w) => {
    c.strokeStyle = 'rgba(240,240,235,.75)';
    c.lineWidth = 1.6;
    const A = (i: number) => ((i / 7) * Math.PI) / 2;
    for (let i = 0; i <= 7; i++) {
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(Math.cos(A(i)) * w, Math.sin(A(i)) * w);
      c.stroke();
    }
    for (let k = 1; k < 9; k++) {
      c.beginPath();
      c.moveTo(k * 28, 0);
      for (let i = 1; i <= 7; i++) {
        const m = (A(i) + A(i - 1)) / 2; // нити провисают
        c.quadraticCurveTo(Math.cos(m) * k * 25.5, Math.sin(m) * k * 25.5, Math.cos(A(i)) * k * 28, Math.sin(A(i)) * k * 28);
      }
      c.stroke();
    }
    c.fillStyle = 'rgba(30,24,22,.95)'; // паук-жалобщик
    c.beginPath();
    c.ellipse(118, 104, 8, 10, 0.7, 0, 7);
    c.fill();
  });

export function createDrawer(mats: Mats, atlas: Atlas): { drawer: THREE.Group; web: THREE.Mesh } {
  const oak = (w: number, h: number, d: number) => worldUV(bar(w, h, d, 0.004), 1.5);
  const box = group(
    mesh(oak(DW, 0.012, DD), mats.oak),
    mesh(oak(0.012, DH, DD), mats.oak, -DW / 2, DH / 2, 0),
    mesh(oak(0.012, DH, DD), mats.oak, DW / 2, DH / 2, 0),
    mesh(oak(DW, DH, 0.012), mats.oak, 0, DH / 2, -DD / 2),
    mesh(worldUV(bar(DW + 0.05, DH + 0.03, 0.025), 0.9), mats.desk, 0, DH / 2, DD / 2),
    mesh(ball(0.018, 16, 10), mats.brass, 0, DH / 2, DD / 2 + 0.03),
    mesh(cyl(0.024, 0.026, 0.006, 20), mats.brass, 0, DH / 2, DD / 2 + 0.014, Math.PI / 2),
    // хлам: огрызок карандаша, конфеты, скрепки, ключ неизвестно от чего
    gloss(cyl(0.004, 0.004, 0.13, 6), '#b3201d', 0.18, 0.0105, 0.13, 0, 0.7, Math.PI / 2),
    atlas.plane('note', 0.13, 0.085, -0.12, 0.0075, 0.15, -Math.PI / 2, 0, 0.12),
    atlas.plane('quit', 0.105, 0.14, 0.055, 0.0068, 0.125, -Math.PI / 2, 0, -0.22),
    // подушечка с зелёными чернилами
    contact(0.15, 0.12, 0.09, 0.0075, -0.02),
    gloss(bar(0.15, 0.022, 0.12), '#17161a', 0.09, 0.019, -0.02),
    gloss(bar(0.128, 0.01, 0.098), '#0f5a2c', 0.09, 0.028, -0.02),
    gloss(bar(0.15, 0.115, 0.008), '#17161a', 0.09, 0.083, -0.082, -0.25),
    mesh(bar(0.11, 0.012, 0.003, 0.001), mats.brass, 0.09, 0.03, 0.041),
    contact(0.115, 0.085, -0.11, 0.0075, 0.02),
  );
  for (const [x, z, c] of [
    [0.205, -0.02, '#d3a548'],
    [0.222, 0.03, '#a3201d'],
    [0.17, 0.062, '#1f6b43'],
  ] as const) {
    box.add(gloss(ball(0.011, 10, 8), c, x, 0.017, z));
    for (const s of [-1, 1]) box.add(gloss(new THREE.ConeGeometry(0.008, 0.014, 6), c, x + s * 0.015, 0.016, z, 0, 0, s * 1.57)); // фантик
  }
  box.add(
    gloss(new THREE.TorusGeometry(0.012, 0.0028, 6, 16), '#4a4a4c', -0.218, 0.0095, 0.045, Math.PI / 2),
    gloss(cyl(0.0028, 0.0028, 0.05, 6), '#4a4a4c', -0.218, 0.0095, 0.083, Math.PI / 2),
    gloss(bar(0.012, 0.004, 0.01, 0.001), '#4a4a4c', -0.212, 0.0095, 0.1),
  );
  fuse(flat(box));
  const drawer = group(box);
  const web = new THREE.Mesh(
    new THREE.PlaneGeometry(0.2, 0.2),
    new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0.8, map: webTex() }),
  );
  web.rotation.x = -Math.PI / 2;
  web.position.set(-DW / 2 + 0.106, DH - 0.012, -DD / 2 + 0.106);
  drawer.add(web);
  drawer.position.set(0.9, 0.585, 0.215);
  return { drawer, web };
}

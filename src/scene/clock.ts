// Вычурные настенные часы: золото, завитки, маятник и кукушка.
import * as THREE from 'three';
import { mesh, box, cyl, ball, group, bake, canvasTex } from './kit.ts';

export function createClock(mats) {
  const root = group(),
    stat = group();
  const face = new THREE.MeshStandardMaterial({
    roughness: 0.4,
    map: canvasTex(512, 512, (c, w) => {
      const C = w / 2;
      c.fillStyle = '#f6ecd2';
      c.fillRect(0, 0, w, w);
      c.strokeStyle = '#8d6b24';
      c.lineWidth = 6;
      for (const R of [246, 172]) {
        c.beginPath();
        c.arc(C, C, R, 0, 7);
        c.stroke();
      }
      c.fillStyle = '#23180e';
      c.font = '700 58px "Old Standard TT"';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((n, i) => {
        c.save();
        c.translate(C, C);
        c.rotate((i * Math.PI) / 6);
        c.fillText(n, 0, -208);
        c.restore();
      });
      for (let i = 0; i < 60; i++) {
        c.save();
        c.translate(C, C);
        c.rotate((i * Math.PI) / 30);
        c.fillRect(-1.5, -186, 3, i % 5 ? 8 : 15);
        c.restore();
      }
      c.fillStyle = '#8e1c18';
      c.font = '600 25px Oswald';
      c.fillText('ВРЕМЯ', C, C - 78);
      c.fillText('КАЗЁННОЕ', C, C + 84);
    }),
  });
  const d = new THREE.Mesh(new THREE.CircleGeometry(0.21, 48), face);
  d.position.z = 0.075;
  d.castShadow = false;
  stat.add(d);
  stat.add(
    mesh(cyl(0.25, 0.27, 0.07, 48), mats.oak, 0, 0, 0.035, Math.PI / 2),
    mesh(new THREE.TorusGeometry(0.228, 0.024, 12, 56), mats.gold, 0, 0, 0.075),
  );
  // лучи и завитки
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    if (Math.sin(a) < -0.75) continue;
    const L = i % 2 ? 0.07 : 0.12,
      r = 0.255 + L / 2;
    stat.add(mesh(new THREE.ConeGeometry(0.017, L, 6), mats.gold, Math.cos(a) * r, Math.sin(a) * r, 0.03, 0, 0, a - Math.PI / 2));
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const t = new THREE.TorusGeometry(0.075 - i * 0.017, 0.013, 8, 22, 4.6);
      stat.add(mesh(t, mats.gold, s * (0.2 + i * 0.035), -0.27 - i * 0.075, 0.05, 0, s < 0 ? Math.PI : 0, 0.6 + i));
    }
  // корона
  for (let i = -2; i <= 2; i++)
    stat.add(
      mesh(new THREE.ConeGeometry(0.022, 0.1 + 0.05 * (2 - Math.abs(i)), 6), mats.gold, i * 0.05, 0.37 + 0.02 * (2 - Math.abs(i)), 0.08),
      mesh(ball(0.017, 10, 8), mats.red, i * 0.05, 0.43 + 0.045 * (2 - Math.abs(i)), 0.08),
    );
  stat.add(mesh(box(0.27, 0.045, 0.07), mats.gold, 0, 0.32, 0.07));
  // короб маятника
  stat.add(
    mesh(box(0.25, 0.52, 0.05, 0.02), mats.oak, 0, -0.5, 0.025),
    mesh(box(0.29, 0.035, 0.09), mats.gold, 0, -0.77, 0.04),
    mesh(new THREE.ConeGeometry(0.11, 0.13, 6), mats.gold, 0, -0.85, 0.04, Math.PI),
  );
  bake(stat);
  root.add(stat);

  const pend = group(
    mesh(cyl(0.006, 0.006, 0.4, 8), mats.brass, 0, -0.2, 0),
    mesh(cyl(0.06, 0.06, 0.018, 28), mats.brass, 0, -0.41, 0, Math.PI / 2),
  );
  pend.position.set(0, -0.25, 0.085);
  const hand = (l, w, z) => {
    const g = group(
      mesh(new THREE.BoxGeometry(w, l, 0.006), mats.black, 0, l / 2 - 0.02, 0),
      mesh(new THREE.ConeGeometry(w * 1.7, 0.035, 4), mats.black, 0, l - 0.01, 0),
    );
    g.position.z = z;
    return g;
  };
  const hour = hand(0.105, 0.013, 0.084),
    min = hand(0.165, 0.008, 0.092);
  // кукушка выезжает каждый час
  const bird = group(
    mesh(ball(0.036, 14, 10), mats.red),
    mesh(ball(0.024, 12, 8), mats.red, 0, 0.034, 0.02),
    mesh(new THREE.ConeGeometry(0.009, 0.03, 8), mats.gold, 0, 0.034, 0.055, Math.PI / 2),
  );
  bird.position.set(0, 0.255, -0.06);
  root.add(pend, hour, min, bird, mesh(ball(0.014, 12, 8), mats.gold, 0, 0, 0.098));
  root.position.set(0.82, 1.98, -4.06);
  let phase = 0;
  return {
    root,
    bird,
    /** minutes — минуты от полуночи. */
    set(minutes, dt) {
      hour.rotation.z = -(minutes / 720) * Math.PI * 2;
      min.rotation.z = -(minutes / 60) * Math.PI * 2;
      phase += dt * 4.4;
      pend.rotation.z = Math.sin(phase) * 0.2;
      return Math.sin(phase);
    },
  };
}

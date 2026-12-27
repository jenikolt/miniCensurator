// Окно, шторы и вид: небо, крыши с трубами, вечером окна. Три плоскости вместо города.
import * as THREE from 'three';
import type { Mats } from '../materials.ts';
import { ball, canvasTex, cyl, group, hitBox, mesh } from '../kit.ts';
import { bar, flat, onWall, tint } from './parts.ts';
import { W, WINDOW } from './plan.ts';

const rnd = (i: number) => {
  const s = Math.sin(i * 91.7 + 3.1) * 9371.3;
  return s - Math.floor(s);
};
interface House {
  x: number;
  w: number;
  y: number;
  roof: number;
}
const HOUSES: House[] = [];
for (let x = -20, i = 0; x < 1024; i++) {
  const w = 90 + rnd(i) * 110;
  HOUSES.push({ x, w, y: 250 + rnd(i + 40) * 130, roof: 30 + rnd(i + 80) * 50 });
  x += w - 4;
}
const panes = (h: House, i: number, each: (x: number, y: number, k: number) => void) => {
  let k = 0;
  for (let y = h.y + 26; y < 512; y += 44) for (let x = h.x + 16; x < h.x + h.w - 24; x += 30) each(x, y, i * 50 + k++);
};

export function buildWindow(mats: Mats, root: THREE.Group, stat: THREE.Group): (t: number) => void {
  const { z0, z1, y0, y1 } = WINDOW,
    mid = (z0 + z1) / 2,
    len = z1 - z0,
    cy = (y0 + y1) / 2,
    hh = y1 - y0;

  // вид за окном
  const skyMat = new THREE.MeshBasicMaterial({
    map: canvasTex(256, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#c4ccd6');
      g.addColorStop(1, '#ffffff');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) {
        c.fillStyle = 'rgba(255,255,255,.35)';
        c.beginPath();
        c.ellipse(rnd(i) * w, 40 + rnd(i + 30) * 130, 18 + rnd(i + 5) * 34, 6 + rnd(i + 9) * 8, 0, 0, 7);
        c.fill();
      }
    }),
  });
  const townMat = new THREE.MeshBasicMaterial({
    alphaTest: 0.5,
    map: canvasTex(1024, 512, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      HOUSES.forEach((b, i) => {
        c.fillStyle = ['#a5785a', '#b79873', '#8d8a78', '#a8885e', '#94705e'][i % 5]!;
        c.fillRect(b.x, b.y, b.w, h);
        c.fillStyle = ['#5a3a32', '#4a4644', '#6a3a2c'][i % 3]!;
        c.beginPath();
        c.moveTo(b.x - 6, b.y + 2);
        c.lineTo(b.x + b.w * 0.18, b.y - b.roof);
        c.lineTo(b.x + b.w * 0.82, b.y - b.roof);
        c.lineTo(b.x + b.w + 6, b.y + 2);
        c.fill();
        for (let k = 0; k < 2; k++) {
          const cx = b.x + b.w * (0.3 + k * 0.36);
          c.fillStyle = '#7a4a3a';
          c.fillRect(cx, b.y - b.roof - 22 - rnd(i + k) * 14, 14, 44);
          c.fillStyle = '#33292a';
          c.fillRect(cx - 3, b.y - b.roof - 26 - rnd(i + k) * 14, 20, 6);
        }
        c.fillStyle = '#4b4a4c';
        panes(b, i, (x, y) => c.fillRect(x, y, 16, 25));
      });
      // каланча с громкоговорителем: следит за тишиной
      c.fillStyle = '#7d5a4a';
      c.fillRect(560, 120, 44, 400);
      c.fillStyle = '#4a4644';
      c.beginPath();
      c.moveTo(548, 122);
      c.lineTo(582, 66);
      c.lineTo(616, 122);
      c.fill();
      c.fillStyle = '#d9c8a0';
      c.beginPath();
      c.arc(582, 158, 16, 0, 7);
      c.fill();
      c.fillStyle = '#33292a';
      for (const s of [-1, 1]) {
        c.beginPath();
        c.moveTo(582 + s * 22, 104);
        c.lineTo(582 + s * 52, 92);
        c.lineTo(582 + s * 52, 118);
        c.fill();
      }
    }),
  });
  const litMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
    map: canvasTex(1024, 512, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      HOUSES.forEach((b, i) =>
        panes(b, i, (x, y, k) => {
          if (rnd(k) < 0.42) return;
          c.fillStyle = ['#ffd37a', '#ffbf5a', '#ffe3a0'][k % 3]!;
          c.fillRect(x, y, 16, 25);
        }),
      );
      c.fillStyle = '#ffe9b0';
      c.beginPath();
      c.arc(582, 158, 15, 0, 7);
      c.fill();
    }),
  });
  const far = (w: number, h: number, mat: THREE.Material, x: number, y: number, z: number, order: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.y = Math.PI / 2;
    m.renderOrder = order;
    root.add(m);
    return m;
  };
  far(6, 4, skyMat, -W - 2.4, 1.9, -4.1, 0);
  far(5, 2.5, townMat, -W - 1.7, 1.3, -3.75, 0);
  const lit = far(5, 2.5, litMat, -W - 1.69, 1.3, -3.75, 1);

  // проём, рама, переплёт, подоконник
  const g = group();
  for (const y of [-hh / 2, hh / 2]) g.add(tint(bar(len + 0.1, 0.05, 0.3), '#efe8d6', 0, y, -0.14));
  for (const x of [-len / 2, len / 2]) g.add(tint(bar(0.05, hh, 0.3), '#efe8d6', x, 0, -0.14));
  const edge = (w: number, h: number, x: number, y: number) => g.add(tint(bar(w, h, 0.05, 0.012), '#f3ecdc', x, y, 0.012));
  edge(len + 0.2, 0.1, 0, hh / 2 + 0.05);
  for (const x of [-1, 1]) edge(0.1, hh, x * (len / 2 + 0.05), 0);
  for (const x of [-len / 4, len / 4]) {
    for (const s of [-1, 1]) g.add(tint(bar(0.045, hh - 0.04, 0.05), '#f3ecdc', x + s * (len / 4 - 0.022), 0, -0.09));
    for (const y of [-hh / 2 + 0.045, 0.325, hh / 2 - 0.045]) g.add(tint(bar(len / 2 - 0.05, 0.045, 0.05), '#f3ecdc', x, y, -0.09));
  }
  g.add(
    tint(bar(len + 0.26, 0.045, 0.34, 0.014), '#efe8d6', 0, -hh / 2 - 0.02, 0.1),
    mesh(bar(0.02, 0.09, 0.03), mats.brass, 0.03, -0.02, -0.05),
  );
  // створки заколочены доской: проветривать не велено
  g.add(tint(bar(0.46, 0.075, 0.018, 0.004), '#8a6238', 0, -0.16, -0.055, 0, 0, 0.07));
  for (const x of [-0.19, -0.16, 0.16, 0.19])
    g.add(tint(cyl(0.007, 0.007, 0.004, 8), '#2b2018', x, -0.16 + x * 0.07 + ((x * 100) % 2) * 0.012, -0.044, Math.PI / 2));
  onWall(g, 'left', mid, cy, 0);
  g.rotation.y = Math.PI / 2;
  stat.add(flat(g));

  // шторы складками, ламбрекен, подхваты
  const curtain = (s: number) => {
    const N = 40,
      rows: [number, number, number][] = [
        [0, 0.26, 0],
        [0.45, 0.25, 0],
        [1.05, 0.13, 0.07],
        [1.12, 0.12, 0.075],
        [1.5, 0.2, 0.04],
        [1.98, 0.23, 0.02],
      ];
    const pos: number[] = [],
      ix: number[] = [];
    rows.forEach(([y, half, out], r) => {
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        pos.push((t - 0.5) * 2 * half + s * out, -y, 0.03 * Math.sin(t * Math.PI * 14) * (half / 0.26 + 0.3) + 0.045);
        if (r && i) {
          const a = r * (N + 1) + i,
            b = a - N - 1;
          ix.push(b - 1, a - 1, b, b, a - 1, a);
        }
      }
    });
    const q = new THREE.BufferGeometry();
    q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    q.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute(
        pos.flatMap((_, i) => (i % 3 ? [] : [pos[i]!, pos[i + 1]!])),
        2,
      ),
    );
    q.setIndex(ix);
    q.computeVertexNormals();
    return group(
      mesh(q, mats.velvet),
      mesh(new THREE.TorusGeometry(0.1, 0.013, 6, 24), mats.gold, s * 0.072, -1.09, 0.05, Math.PI / 2, 0, 0),
      mesh(ball(0.022, 8, 6), mats.gold, s * 0.05, -1.13, 0.16),
    );
  };
  const cloth = group();
  for (const s of [-1, 1]) {
    const k = curtain(s);
    k.position.set(s * (len / 2 + 0.08), 0, 0.02);
    cloth.add(k);
  }
  for (let i = 0; i < 5; i++) {
    const v = new THREE.Shape();
    v.moveTo(-0.24, 0);
    v.lineTo(0.24, 0);
    v.lineTo(0.24, -0.12);
    v.quadraticCurveTo(0, -0.34, -0.24, -0.12);
    const e = new THREE.ExtrudeGeometry(v, { depth: 0.02, bevelEnabled: false, curveSegments: 10 });
    cloth.add(
      mesh(e, mats.velvet, (i - 2) * 0.46, 0.04, 0.1 + (i % 2) * 0.022),
      mesh(ball(0.016, 8, 6), mats.gold, (i - 2) * 0.46, -0.21, 0.12 + (i % 2) * 0.022),
    );
  }
  cloth.add(mesh(cyl(0.018, 0.018, 2.5, 12), mats.brass, 0, 0.04, 0.075, 0, 0, Math.PI / 2));
  for (const s of [-1, 1]) cloth.add(mesh(ball(0.036, 12, 8), mats.brass, s * 1.26, 0.04, 0.075));
  onWall(cloth, 'left', mid, 2.62, 0.02);
  stat.add(flat(cloth));
  onWall(hitBox(root, len, hh, 0.1, { type: 'decor:window', label: 'Окно' }), 'left', mid, cy, 0.02);

  // краски дня
  const [dawn, noon, dusk, night] = ['#f3cfa4', '#cfe6f2', '#f08a4b', '#28325c'].map(x => new THREE.Color(x)) as [
    THREE.Color,
    THREE.Color,
    THREE.Color,
    THREE.Color,
  ];
  const [td, tn, tk, tg] = ['#e8cdb0', '#f6f0e4', '#9a5a48', '#2c3050'].map(x => new THREE.Color(x)) as [
    THREE.Color,
    THREE.Color,
    THREE.Color,
    THREE.Color,
  ];
  const run = (out: THREE.Color, t: number, a: THREE.Color, b: THREE.Color, c: THREE.Color, d: THREE.Color) => {
    if (t < 0.35) out.lerpColors(a, b, t / 0.35);
    else if (t < 0.65) out.copy(b);
    else if (t < 0.88) out.lerpColors(b, c, (t - 0.65) / 0.23);
    else out.lerpColors(c, d, Math.min(1, (t - 0.88) / 0.12));
  };
  return t => {
    run(skyMat.color, t, dawn, noon, dusk, night);
    run(townMat.color, t, td, tn, tk, tg);
    litMat.opacity = Math.min(1, Math.max(0, (t - 0.76) / 0.16));
    lit.visible = litMat.opacity > 0;
  };
}

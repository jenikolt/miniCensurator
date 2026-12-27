// Настенные часы с кукушкой: циферблат казённого времени, домик со ставнями, маятник за стеклом, гири-шишки.
import * as THREE from 'three';
import type { Clock } from './api.ts';
import type { Mats } from './materials.ts';
import { ball, canvasTex, cyl, group, hitBox, lathe, mesh, worldUV } from './kit.ts';
import { bar, flat, fuse, gloss, molding } from './room/parts.ts';

const HALF = Math.PI / 2;

const dialTex = () =>
  canvasTex(512, 512, (c, w) => {
    const C = w / 2;
    const g = c.createRadialGradient(C, C, 40, C, C, 256);
    g.addColorStop(0, '#fbf3dc');
    g.addColorStop(1, '#e9d9b0');
    c.fillStyle = g;
    c.fillRect(0, 0, w, w);
    // служебные часы: с девяти до шести — красный сектор
    c.fillStyle = 'rgba(163,32,29,.16)';
    c.beginPath();
    c.moveTo(C, C);
    c.arc(C, C, 172, Math.PI, Math.PI * 2.5);
    c.fill();
    c.fillStyle = '#f7edd2';
    c.beginPath();
    c.arc(C, C, 118, 0, 7);
    c.fill();
    c.strokeStyle = '#8d6b24';
    for (const [R, l] of [
      [248, 7],
      [174, 4],
      [118, 2.5],
    ] as const) {
      c.lineWidth = l;
      c.beginPath();
      c.arc(C, C, R, 0, 7);
      c.stroke();
    }
    c.fillStyle = '#23180e';
    c.font = '700 60px "Old Standard TT"';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((n, i) => {
      c.save();
      c.translate(C, C);
      c.rotate((i * Math.PI) / 6);
      c.fillText(n, 0, -211);
      c.restore();
    });
    for (let i = 0; i < 60; i++) {
      c.save();
      c.translate(C, C);
      c.rotate((i * Math.PI) / 30);
      c.fillRect(i % 5 ? -1.5 : -3, -170, i % 5 ? 3 : 6, i % 5 ? 10 : 20);
      c.restore();
    }
    c.fillStyle = '#8e1c18';
    c.font = '600 27px Oswald';
    c.fillText('ВРЕМЯ', C, C - 66);
    c.fillText('КАЗЁННОЕ', C, C + 72);
  });

export function createClock(mats: Mats): Clock {
  const root = group(),
    stat = group();
  const oak = (w: number, h: number, d: number, r = 0.008) => worldUV(bar(w, h, d, r), 0.9, true);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.205, 56), new THREE.MeshStandardMaterial({ map: dialTex(), roughness: 0.4 }));
  dial.position.z = 0.078;
  stat.add(
    dial,
    mesh(cyl(0.255, 0.275, 0.07, 56), mats.oak, 0, 0, 0.035, HALF),
    mesh(
      lathe(
        [
          [0.204, 0.0],
          [0.206, 0.014],
          [0.217, 0.022],
          [0.232, 0.022],
          [0.244, 0.012],
          [0.252, 0.014],
          [0.258, 0.004],
          [0.258, -0.012],
        ],
        56,
      ),
      mats.gold,
      0,
      0,
      0.078,
      HALF,
    ),
  );
  // дубовые листья вокруг — вместо лучей
  const leaf = new THREE.Shape();
  leaf.moveTo(0, 0);
  for (const [x, y] of [
    [0.02, 0.018],
    [0.014, 0.03],
    [0.03, 0.048],
    [0.02, 0.06],
    [0.026, 0.078],
    [0.012, 0.09],
    [0, 0.112],
  ] as const)
    leaf.lineTo(x, y);
  for (const [x, y] of [
    [-0.012, 0.09],
    [-0.026, 0.078],
    [-0.02, 0.06],
    [-0.03, 0.048],
    [-0.014, 0.03],
    [-0.02, 0.018],
  ] as const)
    leaf.lineTo(x, y);
  for (let i = 0; i < 16; i++) {
    const a = HALF + 0.62 + (i / 15) * (Math.PI * 2 - 1.24);
    if (Math.abs(a - HALF - Math.PI) < 0.5) continue; // снизу — короб маятника
    const g = new THREE.ExtrudeGeometry(leaf, {
      depth: 0.008,
      bevelEnabled: true,
      bevelSegments: 1,
      bevelSize: 0.003,
      bevelThickness: 0.004,
    });
    stat.add(mesh(g, mats.gold, Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0.03 + (i % 2) * 0.012, 0, 0, a - HALF + (i % 2 ? 0.14 : -0.14)));
    stat.add(mesh(ball(0.014, 8, 6), mats.gold, Math.cos(a + 0.12) * 0.275, Math.sin(a + 0.12) * 0.275, 0.045));
  }
  // домик кукушки
  const Y = 0.365;
  stat.add(
    mesh(oak(0.032, 0.17, 0.12), mats.oak, -0.082, Y, 0.06),
    mesh(oak(0.032, 0.17, 0.12), mats.oak, 0.082, Y, 0.06),
    mesh(oak(0.2, 0.024, 0.14), mats.oak, 0, Y - 0.086, 0.07),
    gloss(new THREE.BoxGeometry(0.14, 0.17, 0.01), '#140d0a', 0, Y, 0.006),
  );
  const gable = new THREE.Shape([new THREE.Vector2(-0.098, 0), new THREE.Vector2(0.098, 0), new THREE.Vector2(0, 0.085)]);
  stat.add(mesh(worldUV(new THREE.ExtrudeGeometry(gable, { depth: 0.11, bevelEnabled: false }), 0.9), mats.oak, 0, Y + 0.084, 0.005));
  for (const s of [-1, 1]) stat.add(mesh(oak(0.158, 0.018, 0.15, 0.005), mats.oak, s * 0.06, Y + 0.128, 0.075, 0, 0, s * -0.715));
  stat.add(mesh(ball(0.02, 12, 8), mats.gold, 0, Y + 0.193, 0.08), mesh(ball(0.0115, 8, 6), mats.brass, 0, Y + 0.118, 0.12));
  // короб маятника: тёмная ниша, рамка, стекло, навершие
  const B = -0.53;
  stat.add(
    gloss(new THREE.BoxGeometry(0.21, 0.5, 0.012), '#2a1810', 0, B, 0.012),
    mesh(oak(0.028, 0.52, 0.11), mats.oak, -0.115, B, 0.055),
    mesh(oak(0.028, 0.52, 0.11), mats.oak, 0.115, B, 0.055),
    mesh(
      worldUV(
        molding(
          [
            [0, 0],
            [0.1, 0],
            [0.13, 0.03],
            [0.13, 0.05],
            [0, 0.05],
          ],
          0.3,
        ),
        0.9,
      ),
      mats.oak,
      0,
      B - 0.29,
      0,
    ),
    mesh(
      lathe(
        [
          [0, -0.12],
          [0.02, -0.11],
          [0.024, -0.095],
          [0.012, -0.08],
          [0.06, -0.03],
          [0.09, 0],
        ],
        20,
      ),
      mats.gold,
      0,
      B - 0.29,
      0.055,
    ),
    mesh(bar(0.2, 0.01, 0.012, 0.003), mats.gold, 0, B - 0.235, 0.105),
  );
  for (const s of [-1, 1])
    for (const [r, x, y, a] of [
      [0.05, 0.165, B + 0.14, 0.4],
      [0.032, 0.158, B - 0.2, 2.3],
    ] as const)
      stat.add(
        mesh(new THREE.TorusGeometry(r, 0.011, 7, 20, 4.4), mats.gold, s * x, y, 0.045, 0, s < 0 ? Math.PI : 0, a),
        mesh(ball(0.015, 8, 6), mats.gold, s * x, y, 0.045),
      );
  // гири-шишки на цепочках
  for (const [x, l] of [
    [-0.055, 0.17],
    [0.055, 0.25],
  ] as const) {
    stat.add(
      mesh(cyl(0.0025, 0.0025, l + 0.04, 5), mats.brass, x, -0.3 - l / 2, 0.05),
      mesh(
        lathe(
          [
            [0, -0.075],
            [0.012, -0.065],
            [0.021, -0.035],
            [0.019, -0.01],
            [0.008, 0],
          ],
          9,
        ),
        mats.brass,
        x,
        -0.31 - l,
        0.05,
      ),
    );
  }
  fuse(flat(stat));

  const pend = fuse(
    flat(
      group(
        mesh(cyl(0.005, 0.005, 0.4, 8), mats.brass, 0, -0.2, 0),
        mesh(cyl(0.056, 0.056, 0.012, 28), mats.brass, 0, -0.41, 0, HALF),
        mesh(ball(0.03, 14, 8), mats.brass, 0, -0.41, 0.002),
      ),
    ),
  );
  pend.position.set(0, -0.25, 0.085);

  const hand = (l: number, w: number, z: number) => {
    const s = new THREE.Shape();
    s.moveTo(-w * 0.5, -0.03);
    s.lineTo(w * 0.5, -0.03);
    s.lineTo(w * 0.42, l * 0.55);
    s.lineTo(w * 1.5, l * 0.68);
    s.lineTo(0, l);
    s.lineTo(-w * 1.5, l * 0.68);
    s.lineTo(-w * 0.42, l * 0.55);
    const m = gloss(new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: false }), '#17120f');
    m.castShadow = false;
    m.position.z = z;
    return m;
  };
  const hour = hand(0.115, 0.013, 0.085),
    min = hand(0.17, 0.009, 0.092);

  // кукушка с портфелем выезжает каждый час, ставни распахиваются сами
  const bird = group(
    gloss(ball(0.034, 14, 10), '#a3201d', 0, -0.006, 0),
    gloss(ball(0.024, 12, 8), '#a3201d', 0, 0.03, 0.02),
    gloss(new THREE.ConeGeometry(0.009, 0.03, 8), '#e0b04a', 0, 0.028, 0.054, HALF),
    gloss(ball(0.005, 6, 5), '#120d0a', -0.013, 0.037, 0.038),
    gloss(ball(0.005, 6, 5), '#120d0a', 0.013, 0.037, 0.038),
    gloss(bar(0.032, 0.024, 0.01, 0.002), '#5b3a1e', 0.03, -0.022, 0.026),
  );
  bird.children[0]!.scale.set(0.9, 1.05, 1.2);
  fuse(flat(bird));
  bird.position.set(0, Y - 0.018, -0.06);
  bird.scale.setScalar(0.95);
  const doors = [-1, 1].map(s => {
    const d = group(
      mesh(oak(0.065, 0.145, 0.01, 0.004), mats.oak, -s * 0.0325, 0, 0),
      mesh(worldUV(bar(0.036, 0.09, 0.016, 0.004), 0.9), mats.oak, -s * 0.0325, 0, 0.002),
    );
    fuse(flat(d));
    d.position.set(s * 0.066, Y, 0.122);
    return d;
  });
  root.add(stat, pend, hour, min, bird, ...doors, flat(mesh(cyl(0.012, 0.015, 0.012, 14), mats.gold, 0, 0, 0.1, HALF)));
  hitBox(root, 0.72, 1.5, 0.2, { type: 'decor:clock', label: 'Часы' }, 0, -0.15, 0.05);
  root.position.set(0.82, 1.98, -4.09);

  let phase = 0;
  return {
    root,
    bird,
    set(minutes, dt) {
      hour.rotation.z = -(minutes / 720) * Math.PI * 2;
      min.rotation.z = -(minutes / 60) * Math.PI * 2;
      phase += dt * 4.4;
      pend.rotation.z = Math.sin(phase) * 0.13;
      const open = Math.min(1, Math.max(0, (bird.position.z + 0.06) / 0.09)) * 1.9;
      doors[0]!.rotation.y = -open;
      doors[1]!.rotation.y = open;
      // пока ставни закрыты, птице незачем рисоваться
      bird.visible = open > 0.01;
      return Math.sin(phase);
    },
  };
}

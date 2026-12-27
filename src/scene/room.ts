import * as THREE from 'three';
import { mesh, box, cyl, ball, lathe, group, bake, canvasTex, worldUV } from './kit.ts';

export const DOOR = { x: -0.62, z: -4.1, w: 1.04, h: 2.12 };
const W = 3.1,
  H = 3.05,
  BACK = -4.1,
  FRONT = 2.4;

const wallpaper = () =>
  canvasTex(
    256,
    256,
    (c, w, h) => {
      c.fillStyle = '#6f7f5c';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#78885f';
      c.fillRect(0, 0, 64, h);
      c.fillRect(128, 0, 64, h);
      c.strokeStyle = '#b39b57';
      c.lineWidth = 1.5;
      for (const x of [0, 64, 128, 192, 256]) {
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x, h);
        c.stroke();
      }
      c.fillStyle = 'rgba(200,175,100,.6)';
      for (const [x, y] of [
        [32, 64],
        [96, 192],
        [160, 64],
        [224, 192],
      ]) {
        for (let i = 0; i < 8; i++) {
          c.save();
          c.translate(x, y);
          c.rotate((i * Math.PI) / 4);
          c.beginPath();
          c.ellipse(0, -14, 4, 11, 0, 0, 7);
          c.fill();
          c.restore();
        }
        c.beginPath();
        c.arc(x, y, 4, 0, 7);
        c.fill();
      }
    },
    [1, 1],
  );

function posterTex(bg, fg, lines, icon) {
  return canvasTex(384, 540, (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = fg;
    c.lineWidth = 8;
    c.strokeRect(16, 16, w - 32, h - 32);
    c.fillStyle = fg;
    c.textAlign = 'center';
    icon(c, w, h);
    lines.forEach(([t, size, y]) => {
      c.font = `600 ${size}px Oswald`;
      c.fillText(t, w / 2, y, w - 50);
    });
  });
}

function leaderTex() {
  return canvasTex(512, 640, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, 250, 40, w / 2, 280, 430);
    g.addColorStop(0, '#8b5a3a');
    g.addColorStop(1, '#22120d');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#39404f';
    c.beginPath();
    c.ellipse(w / 2, 660, 270, 230, 0, 0, 7);
    c.fill(); // китель
    c.fillStyle = '#e8e1d0';
    c.beginPath();
    c.moveTo(200, 440);
    c.lineTo(312, 440);
    c.lineTo(256, 545);
    c.fill();
    c.fillStyle = '#d99a78';
    c.beginPath();
    c.ellipse(w / 2, 400, 128, 74, 0, 0, 7);
    c.fill(); // подбородки
    c.fillStyle = '#e5ab88';
    c.beginPath();
    c.ellipse(w / 2, 280, 122, 158, 0, 0, 7);
    c.fill();
    c.strokeStyle = '#b9785a';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(w / 2, 330, 92, 0.5, 2.6);
    c.stroke();
    c.fillStyle = '#d98b6c';
    c.beginPath();
    c.ellipse(w / 2, 295, 27, 36, 0, 0, 7);
    c.fill();
    c.fillStyle = '#2a1a14';
    c.beginPath();
    c.ellipse(w / 2 - 42, 340, 56, 19, -0.22, 0, 7);
    c.ellipse(w / 2 + 42, 340, 56, 19, 0.22, 0, 7);
    c.fill();
    for (const s of [-1, 1]) {
      // глаза следят за вами
      c.fillStyle = '#f4ead8';
      c.beginPath();
      c.ellipse(w / 2 + s * 50, 236, 21, 11, 0, 0, 7);
      c.fill();
      c.fillStyle = '#1b110d';
      c.beginPath();
      c.arc(w / 2 + s * 50, 239, 9, 0, 7);
      c.fill();
      c.save();
      c.translate(w / 2 + s * 52, 206);
      c.rotate(s * -0.34);
      c.fillRect(-36, -9, 72, 17);
      c.restore();
    }
    c.beginPath();
    c.ellipse(w / 2, 150, 112, 42, 0, Math.PI, 0);
    c.fill();
    c.fillStyle = '#e0b04a';
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.arc(328 + (i % 3) * 38, 532 + Math.floor(i / 3) * 44, 15, 0, 7);
      c.fill();
    }
  });
}

function framed(mats, tex, w, h) {
  const g = group();
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }));
  pic.position.z = 0.012;
  g.add(pic);
  const t = 0.05;
  g.add(
    mesh(box(w + t * 2, t, 0.05), mats.gold, 0, h / 2 + t / 2, 0),
    mesh(box(w + t * 2, t, 0.05), mats.gold, 0, -h / 2 - t / 2, 0),
    mesh(box(t, h, 0.05), mats.gold, w / 2 + t / 2, 0, 0),
    mesh(box(t, h, 0.05), mats.gold, -w / 2 - t / 2, 0, 0),
  );
  return g;
}

export function createRoom(mats) {
  const root = group(),
    stat = group();
  const paper = new THREE.MeshStandardMaterial({ map: wallpaper(), roughness: 0.9 });
  const wall = (w, h, x, y, z, ry = 0) => {
    const g = new THREE.PlaneGeometry(w, h),
      uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w * 1.6, uv.getY(i) * h * 1.6);
    const m = mesh(g, paper, x, y, z, 0, ry);
    m.castShadow = false;
    stat.add(m);
  };
  const depth = FRONT - BACK,
    midZ = (FRONT + BACK) / 2,
    L = DOOR.x - DOOR.w / 2,
    R = DOOR.x + DOOR.w / 2;
  wall(L + W, H, (L - W) / 2, H / 2, BACK);
  wall(W - R, H, (R + W) / 2, H / 2, BACK);
  wall(DOOR.w, H - DOOR.h, DOOR.x, (H + DOOR.h) / 2, BACK);
  wall(depth, H, W, H / 2, midZ, -Math.PI / 2);
  // левая стена с окном: z от -2.6 до -1.0
  wall(BACK * -1 - 2.6, H, -W, H / 2, (BACK - 2.6) / 2, Math.PI / 2);
  wall(FRONT + 1, H, -W, H / 2, (FRONT - 1) / 2, Math.PI / 2);
  wall(1.6, 0.85, -W, 0.425, -1.8, Math.PI / 2);
  wall(1.6, H - 2.4, -W, (H + 2.4) / 2, -1.8, Math.PI / 2);

  const floor = mesh(new THREE.PlaneGeometry(W * 2, depth), mats.floor, 0, 0, midZ, -Math.PI / 2);
  floor.castShadow = false;
  const ceil = mesh(new THREE.PlaneGeometry(W * 2, depth), mats.plaster, 0, H, midZ, Math.PI / 2);
  ceil.castShadow = false;
  stat.add(floor, ceil);

  // дубовые панели, плинтус, карниз
  const panel = (w, x, z, ry) => {
    const g = group(
      mesh(worldUV(box(w, 0.92, 0.04), 0.7), mats.oak, 0, 0.46, 0),
      mesh(worldUV(box(w, 0.06, 0.08), 0.7), mats.oak, 0, 0.94, 0.01),
      mesh(worldUV(box(w, 0.13, 0.07), 0.7), mats.oak, 0, 0.065, 0.01),
    );
    const n = Math.max(1, Math.round(w / 0.55));
    for (let i = 0; i < n; i++)
      g.add(mesh(worldUV(box(w / n - 0.13, 0.58, 0.03, 0.012), 0.7), mats.oak, -w / 2 + (i + 0.5) * (w / n), 0.52, 0.02));
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    stat.add(g);
  };
  panel(L + W - 0.09, (L - 0.09 - W) / 2, BACK, 0);
  panel(W - R - 0.09, (R + 0.09 + W) / 2, BACK, 0);
  panel(depth, -W, midZ, Math.PI / 2);
  panel(depth, W, midZ, -Math.PI / 2);
  stat.add(mesh(box(W * 2, 0.12, 0.12), mats.plaster, 0, H - 0.06, BACK + 0.05));
  // дорожка от двери до стола
  const rug = new THREE.MeshStandardMaterial({
    roughness: 1,
    map: canvasTex(256, 512, (c, w, h) => {
      c.fillStyle = '#7e1a1c';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#d3a548';
      c.lineWidth = 7;
      c.strokeRect(18, 18, w - 36, h - 36);
      c.lineWidth = 2;
      c.strokeRect(34, 34, w - 68, h - 68);
      for (let y = 80; y < h - 40; y += 72) {
        c.save();
        c.translate(w / 2, y);
        c.rotate(Math.PI / 4);
        c.strokeRect(-20, -20, 40, 40);
        c.fillStyle = '#d3a548';
        c.fillRect(-7, -7, 14, 14);
        c.restore();
      }
    }),
  });
  const run = mesh(box(1.25, 0.014, 2.9), rug, -0.35, 0.007, -2.55);
  run.castShadow = false;
  stat.add(run);

  // дверная коробка, табличка, коридор
  const f = 0.1;
  stat.add(
    mesh(worldUV(box(f, DOOR.h + f, 0.16), 0.7), mats.oak, L - f / 2, (DOOR.h + f) / 2, BACK),
    mesh(worldUV(box(f, DOOR.h + f, 0.16), 0.7), mats.oak, R + f / 2, (DOOR.h + f) / 2, BACK),
    mesh(worldUV(box(DOOR.w + f * 2, f, 0.18), 0.7), mats.oak, DOOR.x, DOOR.h + f / 2, BACK),
  );
  const sign = new THREE.MeshStandardMaterial({
    roughness: 0.5,
    map: canvasTex(512, 96, (c, w, h) => {
      c.fillStyle = '#7e1a1c';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = c.fillStyle = '#efd28a';
      c.lineWidth = 5;
      c.strokeRect(8, 8, w - 16, h - 16);
      c.font = '600 54px Oswald';
      c.textAlign = 'center';
      c.fillText('ВЫХОДА НЕТ', w / 2, 68);
    }),
  });
  stat.add(mesh(box(0.72, 0.135, 0.02), sign, DOOR.x, DOOR.h + 0.2, BACK + 0.02));
  const hallMat = new THREE.MeshBasicMaterial({
    map: canvasTex(128, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#8d9a7a');
      g.addColorStop(0.55, '#a9b08c');
      g.addColorStop(0.56, '#3e5a49');
      g.addColorStop(1, '#1f2d25');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }),
  });
  const hall = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), hallMat);
  hall.position.set(DOOR.x, 1.4, BACK - 1.5);
  root.add(hall);
  const hf = mesh(new THREE.PlaneGeometry(4, 1.6), mats.floor, DOOR.x, 0, BACK - 0.8, -Math.PI / 2);
  hf.castShadow = false;
  stat.add(hf);

  // книжный шкаф с «делами»
  const shelf = group(mesh(worldUV(box(1.0, 2.2, 0.04), 0.7), mats.oak, 0, 1.1, -0.16));
  for (const x of [-0.5, 0.5]) shelf.add(mesh(worldUV(box(0.05, 2.2, 0.36), 0.7), mats.oak, x, 1.1, 0));
  const fold = ['#7a2a22', '#2d4a3a', '#3a3d57', '#8a6a35', '#54302a', '#c2b28a'].map(
    c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }),
  );
  for (let s = 0; s < 6; s++) {
    const y = 0.05 + s * 0.42;
    shelf.add(mesh(worldUV(box(1.0, 0.04, 0.36), 0.7), mats.oak, 0, y, 0));
    if (s === 5) break;
    for (let x = -0.44, i = 0; x < 0.42; i++) {
      const w = 0.035 + ((i * 7 + s * 3) % 5) * 0.009,
        h = 0.26 + ((i * 5 + s) % 4) * 0.022;
      if ((i + s * 2) % 9 !== 5)
        shelf.add(mesh(new THREE.BoxGeometry(w, h, 0.22), fold[(i * 3 + s) % 6], x + w / 2, y + 0.02 + h / 2, 0.02));
      x += w + 0.004;
    }
  }
  shelf.position.set(2.45, 0, BACK + 0.22);
  stat.add(shelf);

  // бюст на шкафу и сейф
  const bust = group(
    mesh(cyl(0.09, 0.11, 0.06), mats.plaster, 0, 0.03, 0),
    mesh(
      lathe([
        [0, 0],
        [0.16, 0.02],
        [0.15, 0.1],
        [0.06, 0.17],
        [0.055, 0.22],
      ]),
      mats.plaster,
      0,
      0.06,
      0,
    ),
    mesh(ball(0.095), mats.plaster, 0, 0.35, 0),
    mesh(ball(0.022), mats.plaster, 0, 0.34, 0.095),
  );
  bust.position.set(2.45, 2.17, BACK + 0.24);
  stat.add(bust);
  const safe = group(
    mesh(box(0.62, 0.8, 0.5, 0.03), mats.green, 0, 0.4, 0),
    mesh(box(0.52, 0.7, 0.03, 0.02), mats.green, 0, 0.4, 0.25),
    mesh(cyl(0.05, 0.05, 0.04), mats.brass, -0.1, 0.46, 0.28, Math.PI / 2),
    mesh(box(0.03, 0.14, 0.03), mats.brass, 0.12, 0.44, 0.28),
  );
  safe.position.set(-2.6, 0, BACK + 0.35);
  stat.add(safe);

  // картины и плакаты
  const leader = framed(mats, leaderTex(), 0.72, 0.9);
  leader.position.set(-2.1, 1.88, BACK + 0.03);
  stat.add(leader);
  const p1 = framed(
    mats,
    posterTex('#b3231d', '#f6e7c4', [['НЕ ПУЩАТЬ!', 78, 500]], (c, w) => {
      c.beginPath();
      c.arc(w / 2, 215, 135, 0, 7);
      c.fill();
      c.fillStyle = '#b3231d';
      c.fillRect(w / 2 - 98, 188, 196, 54);
    }),
    0.42,
    0.59,
  );
  p1.position.set(1.68, 1.72, BACK + 0.03);
  stat.add(p1);
  const p2 = framed(
    mats,
    posterTex(
      '#e9d9b0',
      '#8e1c18',
      [
        ['СЛОВО —', 66, 330],
        ['НЕ ВОРОБЕЙ:', 56, 400],
        ['ВЫЛЕТИТ — СТАТЬЯ', 46, 462],
      ],
      (c, w) => {
        c.beginPath();
        c.ellipse(w / 2, 170, 82, 56, -0.2, 0, 7);
        c.fill();
        c.beginPath();
        c.arc(w / 2 + 76, 118, 36, 0, 7);
        c.fill();
        c.beginPath();
        c.moveTo(w / 2 + 104, 106);
        c.lineTo(w / 2 + 146, 118);
        c.lineTo(w / 2 + 104, 132);
        c.fill();
        c.lineWidth = 11;
        for (let i = 0; i < 6; i++) {
          c.beginPath();
          c.moveTo(62 + i * 52, 52);
          c.lineTo(62 + i * 52, 258);
          c.stroke();
        }
      },
    ),
    0.5,
    0.7,
  );
  p2.rotation.y = -Math.PI / 2;
  p2.position.set(W - 0.03, 1.75, -2.2);
  stat.add(p2);

  // окно: рама, шторы; стекло меняет цвет по ходу дня
  const sky = new THREE.MeshBasicMaterial({ color: '#cfe4ee' });
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.55), sky);
  pane.rotation.y = Math.PI / 2;
  pane.position.set(-W - 0.04, 1.62, -1.8);
  root.add(pane);
  for (const z of [-2.6, -1.8, -1.0]) stat.add(mesh(box(0.07, 1.6, 0.07), mats.white, -W, 1.62, z));
  for (const y of [0.85, 1.95, 2.4]) stat.add(mesh(box(0.07, 0.07, 1.66), mats.white, -W, y, -1.8));
  stat.add(mesh(box(0.26, 0.04, 1.8), mats.white, -W + 0.1, 0.84, -1.8));
  for (const s of [-1, 1])
    for (let i = 0; i < 6; i++) stat.add(mesh(cyl(0.05, 0.065, 1.9, 10), mats.red, -W + 0.12, 1.55, -1.8 + s * (0.75 + i * 0.065)));
  stat.add(mesh(cyl(0.018, 0.018, 2.6), mats.brass, -W + 0.12, 2.54, -1.8, Math.PI / 2));

  // фикус, который всё видел
  const leaf = new THREE.MeshStandardMaterial({ color: '#2f6a35', roughness: 0.45, side: THREE.DoubleSide });
  const plant = group(
    mesh(
      lathe([
        [0, 0],
        [0.13, 0],
        [0.18, 0.32],
        [0.16, 0.32],
        [0.15, 0.27],
        [0, 0.27],
      ]),
      mats.red,
    ),
    mesh(cyl(0.012, 0.02, 0.9, 8), mats.dark, 0, 0.72, 0),
  );
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4,
      l = mesh(ball(0.1, 10, 6), leaf, Math.cos(a) * 0.17, 0.5 + i * 0.044, Math.sin(a) * 0.17);
    l.scale.set(1.35, 0.1, 0.65);
    l.rotation.set(0, -a, 0.55);
    plant.add(l);
  }
  plant.position.set(-2.62, 0, -0.45);
  stat.add(plant);
  const lampShade = mesh(
    lathe([
      [0.02, 0.16],
      [0.1, 0.14],
      [0.26, 0],
    ]),
    new THREE.MeshStandardMaterial({ color: '#f7e3b5', emissive: '#ffd48a', emissiveIntensity: 0.9, side: THREE.DoubleSide }),
    0,
    2.72,
    -2.2,
  );
  lampShade.castShadow = false;
  stat.add(lampShade, mesh(cyl(0.008, 0.008, 0.2), mats.dark, 0, 2.95, -2.2));

  bake(stat);
  root.add(stat);

  // сама дверь — отдельно, она открывается в коридор
  const door = group(mesh(worldUV(box(DOOR.w, DOOR.h, 0.055), 0.7, false), mats.oak, DOOR.w / 2, DOOR.h / 2, 0));
  for (const [y, h] of [
    [0.52, 0.72],
    [1.5, 0.92],
  ])
    for (const x of [0.29, 0.75]) door.add(mesh(worldUV(box(0.34, h, 0.03, 0.014), 0.7), mats.oak, x, y, 0.024));
  door.add(mesh(ball(0.036), mats.brass, DOOR.w - 0.08, 1.02, 0.08), mesh(box(0.05, 0.2, 0.012), mats.brass, DOOR.w - 0.08, 1.0, 0.034));
  bake(door);
  door.position.set(L, 0, BACK);
  root.add(door);

  const [a, b, c] = ['#f3c9a0', '#cfe6f2', '#f08a4b', '#2a3352'].map(x => new THREE.Color(x)),
    night = new THREE.Color('#38406a');
  return {
    root,
    door,
    setDaylight(t) {
      if (t < 0.35) sky.color.lerpColors(a, b, t / 0.35);
      else if (t < 0.65) sky.color.copy(b);
      else if (t < 0.9) sky.color.lerpColors(b, c, (t - 0.65) / 0.25);
      else sky.color.lerpColors(c, night, (t - 0.9) / 0.1);
    },
  };
}

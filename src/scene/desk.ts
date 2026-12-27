import * as THREE from 'three';
import { mesh, box, cyl, ball, lathe, caps, group, bake, canvasTex, worldUV, hitBox } from './kit.ts';

export const TOP = 0.78; // высота столешницы
export const DOC = { x: 0, z: 0.14, w: 0.3, h: 0.424 }; // место документа на столе

const SEG = { round: [0.052, 40], triangle: [0.068, 3], pass: [0.062, 8], approve: [0.06, 48] };

/** Печать: начало координат — центр резинки снизу. */
export function createStamp(shape, mats) {
  const g = group(),
    wood = shape === 'approve' ? mats.green : mats.desk,
    ink = { round: '#5a2a9c', square: '#c01f1f', triangle: '#1c4fa3', pass: '#c05a00', approve: '#177a3b' }[shape];
  const rubber = new THREE.MeshStandardMaterial({ color: ink, roughness: 0.5 });
  if (shape === 'square') g.add(mesh(box(0.092, 0.01, 0.092), rubber, 0, 0.005, 0), mesh(box(0.1, 0.026, 0.1), wood, 0, 0.023, 0));
  else {
    const [r, n] = SEG[shape],
      ry = shape === 'triangle' ? Math.PI : 0;
    const a = mesh(cyl(r * 0.95, r * 0.95, 0.01, n), rubber, 0, 0.005, 0, 0, ry),
      b = mesh(cyl(r, r, 0.026, n), wood, 0, 0.023, 0, 0, ry);
    if (shape === 'approve') {
      a.scale.z = b.scale.z = 0.72;
    }
    if (n === 3) ((b.material = b.material.clone()), (b.material.flatShading = true));
    g.add(a, b);
  }
  g.add(
    mesh(
      lathe(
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
        ],
        26,
      ),
      shape === 'approve' ? mats.gold : wood,
    ),
  );
  g.add(mesh(cyl(0.0125, 0.0125, 0.007, 20), mats.brass, 0, 0.066, 0));
  bake(g);
  g.userData.shape = shape;
  return g;
}

function tray(mats, label, color) {
  const g = group(),
    w = 0.34,
    d = 0.47;
  g.add(mesh(worldUV(box(w, 0.012, d), 1.5), mats.oak, 0, 0.006, 0));
  for (const s of [-1, 1]) g.add(mesh(worldUV(box(0.012, 0.055, d), 1.5), mats.oak, (s * w) / 2, 0.028, 0));
  g.add(mesh(worldUV(box(w, 0.055, 0.012), 1.5), mats.oak, 0, 0.028, -d / 2));
  g.add(mesh(worldUV(box(w, 0.045, 0.012), 1.5), mats.oak, 0, 0.022, d / 2));
  const tag = new THREE.MeshStandardMaterial({
    roughness: 0.5,
    map: canvasTex(256, 48, (c, W, H) => {
      c.fillStyle = color;
      c.fillRect(0, 0, W, H);
      c.fillStyle = '#f7ecd0';
      c.font = '600 34px Oswald';
      c.textAlign = 'center';
      c.fillText(label, W / 2, 37);
    }),
  });
  g.add(mesh(box(0.2, 0.036, 0.004), tag, 0, 0.024, d / 2 + 0.008));
  return g;
}

function phone(mats) {
  const g = group();
  g.add(
    mesh(
      lathe(
        [
          [0, 0],
          [0.12, 0],
          [0.12, 0.02],
          [0.095, 0.06],
          [0.06, 0.092],
          [0, 0.094],
        ],
        4,
      ),
      mats.black,
      0,
      0,
      0,
      0,
      Math.PI / 4,
    ),
  );
  const dial = group(mesh(cyl(0.052, 0.056, 0.012), mats.brass), mesh(cyl(0.024, 0.024, 0.015), mats.white));
  for (let i = 0; i < 10; i++) {
    const a = 0.5 + i * 0.52;
    dial.add(mesh(cyl(0.0075, 0.0075, 0.014, 12), mats.black, Math.cos(a) * 0.039, 0.001, Math.sin(a) * 0.039));
  }
  dial.position.set(0, 0.062, 0.062);
  dial.rotation.x = 0.82;
  g.add(dial);
  for (const s of [-1, 1]) g.add(mesh(box(0.02, 0.035, 0.05), mats.brass, s * 0.045, 0.105, -0.012));
  bake(g);
  const h = group(mesh(caps(0.014, 0.15), mats.black, 0, 0.022, 0, 0, 0, Math.PI / 2));
  for (const s of [-1, 1])
    h.add(
      mesh(cyl(0.024, 0.033, 0.036), mats.black, s * 0.092, 0.002, 0, 0, 0, s * 0.25),
      mesh(cyl(0.034, 0.034, 0.006), mats.brass, s * 0.096, -0.015, 0, 0, 0, s * 0.25),
    );
  bake(h);
  h.position.set(0, 0.132, -0.012);
  // витой провод
  const pts = Array.from({ length: 90 }, (_, i) => {
    const t = i / 89,
      a = i * 1.1;
    return new THREE.Vector3(-0.1 - t * 0.02 + Math.cos(a) * 0.008, 0.018 + Math.sin(a) * 0.008, 0.05 - t * 0.17);
  });
  g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 180, 0.0028, 5), mats.black));
  g.add(h);
  return { root: g, handset: h };
}

function lampModel(mats) {
  const g = group(
    mesh(
      lathe([
        [0, 0],
        [0.085, 0],
        [0.085, 0.014],
        [0.03, 0.03],
        [0.012, 0.05],
        [0.012, 0.32],
        [0, 0.32],
      ]),
      mats.brass,
    ),
  );
  g.add(mesh(cyl(0.008, 0.008, 0.2, 10), mats.brass, 0, 0.32, 0, 0, 0, Math.PI / 2));
  const shade = new THREE.MeshStandardMaterial({
    color: '#1f8a55',
    emissive: '#1c7a45',
    emissiveIntensity: 0.7,
    roughness: 0.15,
    side: THREE.DoubleSide,
  });
  const s = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.3, 24, 1, true, Math.PI / 2, Math.PI), shade, 0, 0.31, 0, 0, 0, Math.PI / 2);
  s.castShadow = false;
  const bulb = mesh(caps(0.016, 0.16), new THREE.MeshBasicMaterial({ color: '#ffeec4' }), 0, 0.33, 0, 0, 0, Math.PI / 2);
  bulb.castShadow = false;
  g.add(s, bulb);
  return { root: g, shade, bulb };
}

export function createDesk(mats, stage) {
  const root = group(),
    stat = group();
  // корпус: столешница, зелёное сукно, тумбы (в правой — место под ящик)
  stat.add(mesh(worldUV(box(2.56, 0.06, 1.14, 0.02), 0.9), mats.desk, 0, TOP - 0.03, -0.05));
  stat.add(mesh(box(1.5, 0.003, 0.84, 0.001), mats.leather, 0, TOP + 0.0008, -0.02));
  for (const [w, d, x, z] of [
    [1.52, 0.012, 0, -0.44],
    [1.52, 0.012, 0, 0.4],
    [0.012, 0.84, -0.755, -0.02],
    [0.012, 0.84, 0.755, -0.02],
  ])
    stat.add(mesh(box(w, 0.004, d, 0.001), mats.gold, x, TOP + 0.001, z));
  stat.add(mesh(worldUV(box(2.4, 0.66, 0.05), 0.9), mats.desk, 0, 0.39, -0.55));
  for (let i = -2; i <= 2; i++) stat.add(mesh(worldUV(box(0.4, 0.46, 0.03, 0.012), 0.9), mats.desk, i * 0.46, 0.4, -0.58));
  stat.add(
    mesh(worldUV(box(0.58, 0.7, 0.98), 0.9), mats.desk, -0.9, 0.37, -0.04),
    mesh(worldUV(box(0.58, 0.55, 0.98), 0.9), mats.desk, 0.9, 0.29, -0.04),
  );
  for (const x of [0.6, 1.2]) stat.add(mesh(worldUV(box(0.03, 0.2, 0.98), 0.9), mats.desk, x, 0.64, -0.04));
  for (const [x, y] of [
    [-0.9, 0.58],
    [-0.9, 0.34],
    [0.9, 0.4],
    [0.9, 0.17],
  ])
    stat.add(mesh(worldUV(box(0.5, 0.19, 0.03), 0.9), mats.desk, x, y, 0.455), mesh(ball(0.017, 12, 8), mats.brass, x, y, 0.485));

  // ящик
  const drawer = group(),
    dw = 0.52,
    dd = 0.46,
    dh = 0.13;
  const din = group(
    mesh(worldUV(box(dw, 0.012, dd), 1.5), mats.oak, 0, 0, 0),
    mesh(worldUV(box(0.012, dh, dd), 1.5), mats.oak, -dw / 2, dh / 2, 0),
    mesh(worldUV(box(0.012, dh, dd), 1.5), mats.oak, dw / 2, dh / 2, 0),
    mesh(worldUV(box(dw, dh, 0.012), 1.5), mats.oak, 0, dh / 2, -dd / 2),
    mesh(worldUV(box(dw + 0.05, dh + 0.03, 0.025), 0.9), mats.desk, 0, dh / 2, dd / 2),
    mesh(ball(0.018, 12, 8), mats.brass, 0, dh / 2, dd / 2 + 0.03),
  );
  // хлам: карандаш, конфеты, фото
  din.add(mesh(cyl(0.004, 0.004, 0.15, 6), mats.red, 0.17, 0.012, 0.13, 0, 0.7, Math.PI / 2));
  for (const [x, z, m] of [
    [0.2, -0.02, mats.gold],
    [0.215, 0.03, mats.red],
    [0.18, 0.035, mats.green],
  ])
    din.add(mesh(ball(0.012, 10, 8), m, x, 0.018, z));
  bake(din);
  drawer.add(din);
  const web = new THREE.Mesh(
    new THREE.PlaneGeometry(0.2, 0.2),
    new THREE.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      opacity: 0.8,
      map: canvasTex(256, 256, (c, w) => {
        c.strokeStyle = 'rgba(240,240,235,.75)';
        c.lineWidth = 1.6;
        const A = i => ((i / 7) * Math.PI) / 2;
        for (let i = 0; i <= 7; i++) {
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(Math.cos(A(i)) * w, Math.sin(A(i)) * w);
          c.stroke();
        }
        for (let k = 1; k < 9; k++) {
          c.beginPath();
          for (let i = 0; i <= 7; i++) c.lineTo(Math.cos(A(i)) * k * 28, Math.sin(A(i)) * k * 28);
          c.stroke();
        }
      }),
    }),
  );
  web.rotation.x = -Math.PI / 2;
  web.position.set(-dw / 2 + 0.106, dh - 0.012, -dd / 2 + 0.106);
  drawer.add(web);
  const note = mesh(
    box(0.13, 0.002, 0.085, 0.001),
    new THREE.MeshStandardMaterial({
      roughness: 0.9,
      map: canvasTex(256, 168, (c, w, h) => {
        c.fillStyle = '#efe2b8';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#8e1c18';
        c.font = '600 38px Oswald';
        c.textAlign = 'center';
        c.fillText('НЕ ТРОГАТЬ!', w / 2, 62);
        c.fillStyle = '#27418a';
        c.font = '34px "Marck Script"';
        c.fillText('последний раз —', w / 2, 108);
        c.fillText('1974', w / 2, 146);
      }),
    }),
    -0.12,
    0.009,
    0.15,
    0,
    0.12,
  );
  drawer.add(note);
  // подушечка с зелёными чернилами
  const pad = group(
    mesh(box(0.15, 0.022, 0.12), mats.black, 0, 0.011, 0),
    mesh(box(0.128, 0.01, 0.098), new THREE.MeshStandardMaterial({ color: '#0f5a2c', roughness: 0.25 }), 0, 0.02, 0),
    mesh(box(0.15, 0.115, 0.008), mats.black, 0, 0.075, -0.062, -0.25),
  );
  bake(pad);
  pad.position.set(0.09, 0.008, -0.02);
  drawer.add(pad);
  drawer.position.set(0.9, 0.585, 0.215);
  const approveHome = new THREE.Vector3(-0.11, 0.008, 0.02);
  const dust = new THREE.MeshStandardMaterial({ color: '#b5aa98', roughness: 1, transparent: true, opacity: 0.55 });

  // лотки
  const trayIn = tray(mats, 'ВХОДЯЩИЕ', '#7e1a1c'),
    trayOut = tray(mats, 'ПРОВЕРЕНО', '#1f4e39');
  bake(trayIn);
  bake(trayOut);
  const tel = phone(mats),
    lamp = lampModel(mats);

  // печати стоят рядком за документом + красная подушечка
  const stamps = {};
  const stampHome = {};
  [
    ['round', -0.13],
    ['square', 0],
    ['triangle', 0.13],
    ['pass', 0.3],
  ].forEach(([s, x]) => {
    stamps[s] = createStamp(s, mats);
    stampHome[s] = new THREE.Vector3(x, TOP + 0.003, -0.25);
    stamps[s].position.copy(stampHome[s]);
    root.add(stamps[s]);
    hitBox(
      stamps[s],
      0.12,
      0.16,
      0.12,
      { type: 'stamp', shape: s, label: { round: 'Круглая печать', square: 'Квадратная печать', triangle: 'Треугольная печать', pass: 'Спецпечать «Пропустить»' }[s] },
      0,
      0.075,
      0,
    );
  });
  stamps.approve = createStamp('approve', mats);
  stamps.approve.position.copy(approveHome);
  drawer.add(stamps.approve);
  const dusty = mesh(cyl(0.061, 0.061, 0.004, 32), dust, 0, 0.0375, 0);
  dusty.scale.z = 0.72;
  stamps.approve.add(dusty);

  // звонок, чернильница, чай в подстаканнике
  const bell = group(
    mesh(cyl(0.046, 0.05, 0.012), mats.black, 0, 0.006, 0),
    mesh(new THREE.SphereGeometry(0.042, 24, 12, 0, 7, 0, Math.PI / 2), mats.brass, 0, 0.014, 0),
    mesh(cyl(0.007, 0.007, 0.016, 12), mats.brass, 0, 0.062, 0),
  );
  bake(bell);
  const ink = group(
    mesh(box(0.2, 0.018, 0.1), mats.black, 0, 0.009, 0),
    mesh(cyl(0.026, 0.03, 0.045), mats.glass, -0.05, 0.04, 0),
    mesh(cyl(0.022, 0.026, 0.03), mats.black, -0.05, 0.034, 0),
    mesh(cyl(0.026, 0.03, 0.045), mats.glass, 0.05, 0.04, 0),
    mesh(cyl(0.022, 0.026, 0.03), mats.red, 0.05, 0.034, 0),
    mesh(cyl(0.003, 0.006, 0.2, 8), mats.red, 0.01, 0.1, 0.01, 0.35, 0, -0.35),
  );
  bake(ink);
  const teaCup = group(
    mesh(cyl(0.036, 0.034, 0.1), mats.glass, 0, 0.055, 0),
    mesh(cyl(0.032, 0.031, 0.072), mats.tea, 0, 0.042, 0),
    mesh(cyl(0.039, 0.037, 0.055, 24), mats.brass, 0, 0.032, 0),
    mesh(new THREE.TorusGeometry(0.026, 0.005, 8, 20), mats.brass, 0.05, 0.036, 0),
    mesh(cyl(0.0025, 0.0025, 0.13, 6), mats.brass, 0.01, 0.09, 0, 0, 0, -0.3),
  );
  bake(teaCup);
  const papers = group();
  for (let i = 0; i < 9; i++)
    papers.add(
      mesh(new THREE.BoxGeometry(0.21, 0.011, 0.29), i % 3 ? mats.white : mats.red, 0, 0.006 + i * 0.0115, 0, 0, Math.sin(i * 5) * 0.09),
    );
  bake(papers);

  // обеденный пирожок
  const lunch = group(
    mesh(
      lathe([
        [0, 0],
        [0.05, 0],
        [0.085, 0.012],
        [0.082, 0.015],
        [0.05, 0.005],
        [0, 0.005],
      ]),
      mats.white,
    ),
  );
  const pie = mesh(
    caps(0.028, 0.06),
    new THREE.MeshStandardMaterial({ color: '#c98235', roughness: 0.45 }),
    0,
    0.03,
    0,
    0,
    0.5,
    Math.PI / 2,
  );
  pie.scale.set(1, 1, 1.25);
  lunch.add(pie);
  hitBox(lunch, 0.2, 0.12, 0.2, { type: 'lunch', label: 'Съесть пирожок' }, 0, 0.04, 0);
  lunch.visible = false;

  bake(stat);
  root.add(stat, drawer, trayIn, trayOut, tel.root, lamp.root, bell, ink, teaCup, papers, lunch);
  hitBox(trayIn, 0.38, 0.2, 0.5, { type: 'inbox', label: 'Взять документ' }, 0, 0.08, 0);
  hitBox(trayOut, 0.38, 0.2, 0.5, { type: 'outbox', label: 'Отдать в проверенные' }, 0, 0.08, 0);
  hitBox(tel.root, 0.28, 0.22, 0.26, { type: 'phone', label: 'Телефон' }, 0, 0.09, 0);
  hitBox(bell, 0.12, 0.1, 0.12, { type: 'bell', label: 'Вызвать секретаршу' }, 0, 0.04, 0);
  hitBox(lamp.root, 0.32, 0.42, 0.18, { type: 'lamp', label: 'Лампа' }, 0, 0.2, 0);
  hitBox(teaCup, 0.13, 0.16, 0.12, { type: 'tea', label: 'Чай' }, 0, 0.07, 0);
  hitBox(drawer, 0.56, 0.17, 0.08, { type: 'drawer', label: 'Ящик' }, 0, 0.06, 0.25);
  hitBox(drawer, 0.18, 0.18, 0.18, { type: 'approve', label: 'Печать «Одобрено»' }, approveHome.x, 0.08, approveHome.z);
  hitBox(drawer, 0.17, 0.12, 0.16, { type: 'pad', label: 'Смочить чернилами' }, 0.09, 0.05, -0.02);

  const place = (o, x, z, ry = 0) => {
    o.position.set(x, TOP + 0.002, z);
    o.rotation.y = ry;
  };
  return {
    root,
    drawer,
    trayIn,
    trayOut,
    phone: tel,
    lamp,
    stamps,
    stampHome,
    approveHome,
    dusty,
    web,
    bell,
    lunch,
    pie,
    teaCup,
    /** Узкий экран — предметы ближе к центру, чтобы помещались в кадр. */
    layout(narrow) {
      const m = (a, b) => a + (b - a) * narrow;
      place(trayIn, m(-0.52, -0.36), m(-0.17, -0.2), 0.05 * (1 - narrow));
      place(trayOut, m(0.52, 0.36), m(-0.17, -0.2), -0.05 * (1 - narrow));
      place(tel.root, m(0.98, 0.4), m(-0.12, 0.19), -0.35);
      place(lamp.root, m(-0.98, -0.7), -0.38, 0.25);
      place(bell, -0.25, m(-0.45, -0.52));
      place(ink, 0.0, -0.47);
      place(teaCup, m(-0.86, 0.26), m(0.12, -0.52), 0.6);
      place(papers, m(1.05, 0.9), -0.42, 0.2);
      place(lunch, m(-0.64, -0.33), m(0.3, 0.2));
      lamp.root.updateMatrixWorld();
      stage.lamp.position.setFromMatrixPosition(lamp.root.matrixWorld).add(new THREE.Vector3(0.05, 0.27, 0.08));
    },
  };
}

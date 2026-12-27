// Стол цензора: корпус, расстановка предметов, цели для касаний. Детали — в src/scene/desk/.
import * as THREE from 'three';
import type { Shape } from '../types.ts';
import type { Desk } from './api.ts';
import type { Mats } from './materials.ts';
import { ball, box, cyl, group, hitBox, mesh, worldUV } from './kit.ts';
import { bar, castOnly, fuse, matte, molding, satin } from './room/parts.ts';
import { TOP } from './desk/plan.ts';
import { createDeskAtlas } from './desk/labels.ts';
import { createRack, createShrine, createStamp, LABEL, REST } from './desk/stamps.ts';
import { bellModel, inkSet, lampModel, lunchPlate, phone, tea, tray } from './desk/things.ts';
import { createSmalls, item, type Item } from './desk/smalls.ts';
import { createDrawer } from './desk/drawer.ts';

export { DOC, TOP } from './desk/plan.ts';
export { createStamp } from './desk/stamps.ts';

const STEP = 0.118; // шаг печатей на дощечке

/** Столешница, сукно, тумбы; в правой — место под ящик. */
function carcass(mats: Mats): THREE.Group {
  const g = group();
  g.add(mesh(worldUV(box(2.56, 0.06, 1.14, 0.02), 0.9), mats.desk, 0, TOP - 0.03, -0.05));
  g.add(mesh(bar(1.5, 0.003, 0.84, 0.001), mats.felt, 0, TOP + 0.0008, -0.02));
  for (const [w, d, x, z] of [
    [1.52, 0.012, 0, -0.44],
    [1.52, 0.012, 0, 0.4],
    [0.012, 0.84, -0.755, -0.02],
    [0.012, 0.84, 0.755, -0.02],
  ] as const)
    g.add(mesh(bar(w, 0.004, d, 0.001), mats.brass, x, TOP + 0.001, z));
  const under: [number, number][] = [
    [0, 0],
    [0.012, 0],
    [0.02, 0.02],
    [0.045, 0.035],
    [0.045, 0.05],
    [0, 0.05],
  ];
  for (const [len, x, z, ry] of [
    [2.42, 0, -0.565, Math.PI],
    [1.0, -1.19, -0.05, -Math.PI / 2],
    [1.0, 1.215, -0.05, Math.PI / 2],
  ] as const)
    g.add(mesh(worldUV(molding(under, len), 0.9), mats.desk, x, TOP - 0.11, z, 0, ry));
  g.add(mesh(worldUV(bar(2.4, 0.66, 0.05), 0.9), mats.desk, 0, 0.39, -0.55));
  for (let i = -2; i <= 2; i++) g.add(mesh(worldUV(bar(0.4, 0.46, 0.03, 0.012), 0.9), mats.desk, i * 0.46, 0.4, -0.58));
  g.add(
    mesh(worldUV(bar(0.58, 0.7, 0.98), 0.9), mats.desk, -0.9, 0.37, -0.04),
    mesh(worldUV(bar(0.58, 0.55, 0.98), 0.9), mats.desk, 0.9, 0.29, -0.04),
  );
  for (const x of [0.6, 1.2]) g.add(mesh(worldUV(bar(0.03, 0.2, 0.98), 0.9), mats.desk, x, 0.64, -0.04));
  for (const [x, y] of [
    [-0.9, 0.58],
    [-0.9, 0.34],
    [0.9, 0.4],
    [0.9, 0.17],
  ] as const)
    g.add(
      mesh(worldUV(bar(0.5, 0.19, 0.03), 0.9), mats.desk, x, y, 0.455),
      mesh(ball(0.017, 12, 8), mats.brass, x, y, 0.485),
      mesh(cyl(0.023, 0.025, 0.006, 18), mats.brass, x, y, 0.472, Math.PI / 2),
    );
  for (const x of [-1.258, 1.258])
    for (const z of [-0.598, 0.498]) g.add(mesh(bar(0.05, 0.066, 0.05, 0.006), mats.brass, x, TOP - 0.0295, z));
  return g;
}

export function createDesk(mats: Mats, stage: { lamp: THREE.Object3D }): Desk {
  const root = group(),
    atlas = createDeskAtlas();
  const { drawer, web } = createDrawer(mats, atlas),
    approveHome = new THREE.Vector3(-0.11, 0.008, 0.02);
  const trayIn = item(tray(mats, atlas, 'in'), 0.37, 0.07, 0.5, { type: 'inbox', label: 'Взять документ' }, 0, 0.035, 0),
    trayOut = item(tray(mats, atlas, 'out'), 0.37, 0.07, 0.5, { type: 'outbox', label: 'Отдать в проверенные' }, 0, 0.035, 0),
    bell = item(bellModel(mats), 0.15, 0.17, 0.13, { type: 'bell', label: 'Вызвать секретаршу' }, 0, 0.085, 0),
    ink = item(inkSet(mats), 0.21, 0.1, 0.11, { type: 'decor:ink', label: 'Чернильный прибор' }, 0, 0.04, 0),
    teaCup = item(tea(mats), 0.13, 0.16, 0.12, { type: 'tea', label: 'Чай' }, 0, 0.07, 0),
    shrine = item(createShrine(mats, atlas), 0.26, 0.09, 0.24, { type: 'stamp', shape: 'pass', label: LABEL.pass }, 0, 0.045, 0.01),
    rack: Item = { look: createRack(mats, STEP), at: group() },
    small = createSmalls(mats, atlas),
    lamp = lampModel(mats),
    lampItem = { look: lamp.stand, at: lamp.root },
    items: Item[] = [trayIn, trayOut, bell, ink, teaCup, shrine, rack, lampItem, ...Object.values(small)],
    body = carcass(mats);
  const tel = phone(mats),
    { root: lunch, pie } = lunchPlate(mats);
  lunch.visible = false;

  const stamps = {} as Record<Shape, THREE.Object3D>,
    order = ['square', 'round', 'triangle', 'pass'] as const,
    stampHome = Object.fromEntries(order.map(s => [s, new THREE.Vector3()])) as Desk['stampHome'];
  for (const s of order) {
    const m = (stamps[s] = createStamp(s, mats)),
      k = s === 'pass' ? 0.17 : 0.115;
    hitBox(m, k, s === 'pass' ? 0.2 : 0.15, k, { type: 'stamp', shape: s, label: LABEL[s] }, 0, 0.08, 0);
    root.add(m);
  }

  const approve = (stamps.approve = createStamp('approve', mats));
  approve.position.copy(approveHome);
  drawer.add(approve);
  const dusty = mesh(
    cyl(0.061, 0.061, 0.004, 32),
    new THREE.MeshStandardMaterial({ color: '#b5aa98', roughness: 1, transparent: true, opacity: 0.55 }),
    0,
    0.0375,
    0,
  );
  dusty.scale.z = 0.72;
  approve.add(dusty);

  root.add(drawer, tel.root, lunch, ...items.map(i => i.at));
  hitBox(tel.root, 0.28, 0.22, 0.26, { type: 'phone', label: 'Телефон' }, 0, 0.09, 0);
  hitBox(lamp.root, 0.32, 0.42, 0.18, { type: 'lamp', label: 'Лампа' }, 0, 0.2, 0);
  hitBox(lunch, 0.2, 0.12, 0.2, { type: 'lunch', label: 'Съесть пирожок' }, 0, 0.04, 0);
  hitBox(drawer, 0.56, 0.17, 0.08, { type: 'drawer', label: 'Ящик' }, 0, 0.06, 0.25);
  hitBox(drawer, 0.18, 0.18, 0.18, { type: 'approve', label: LABEL.approve }, approveHome.x, 0.08, approveHome.z);
  hitBox(drawer, 0.17, 0.12, 0.16, { type: 'pad', label: 'Смочить чернилами' }, 0.09, 0.05, -0.02);

  const place = (o: THREE.Object3D, x: number, z: number, ry = 0) => {
    o.position.set(x, TOP + 0.002, z);
    o.rotation.y = ry;
  };
  const put = (i: Item, x: number, z: number, ry = 0) => {
    place(i.look, x, z, ry);
    place(i.at, x, z, ry);
  };
  // всё неподвижное — одной склейкой; пересобирается, только когда меняется ширина экрана
  let still: THREE.Group | null = null,
    packed = -1;
  const pack = (narrow: number) => {
    if (packed === narrow) return;
    packed = narrow;
    still?.children.forEach(m => (m as THREE.Mesh).geometry.dispose());
    still?.removeFromParent();
    still = fuse(castOnly(group(body, ...items.map(i => i.look)), [mats.desk, mats.oak, satin, matte], 0.03));
    root.add(still);
  };
  const glow = new THREE.Vector3(0.05, 0.27, 0.08);
  return {
    root,
    drawer,
    trayIn: trayIn.at,
    trayOut: trayOut.at,
    phone: tel,
    lamp,
    stamps,
    stampHome,
    approveHome,
    dusty,
    web,
    bell: bell.at,
    lunch,
    pie,
    teaCup: teaCup.at,
    /** Узкий экран — предметы ближе к центру, чтобы помещались в кадр. */
    layout(narrow) {
      const m = (a: number, b: number) => a + (b - a) * narrow;
      put(trayIn, m(-0.52, -0.36), m(-0.17, -0.2), 0.05 * (1 - narrow));
      put(trayOut, m(0.52, 0.36), m(-0.17, -0.2), -0.05 * (1 - narrow));
      place(tel.root, m(0.98, 0.4), m(-0.12, 0.19), -0.35);
      put(lampItem, m(-0.98, -0.7), -0.38, 0.25);
      put(bell, m(-0.235, -0.215), m(-0.46, -0.52));
      put(ink, narrow < 0.3 ? 0.27 : 1.05, narrow < 0.3 ? -0.51 : -0.12, narrow < 0.3 ? 0 : 1.2);
      if (narrow < 0.5) put(teaCup, -0.86, 0.12, 0.6);
      else put(teaCup, 0.225, -0.52, 0.6);
      place(lunch, m(-0.64, -0.33), m(0.3, 0.2));
      put(small.papers, 1.08, -0.42, 0.2);
      put(small.calendar, m(-0.55, -0.4), -0.51, 0.16);
      put(small.photo, -1.12, -0.12, 0.62);
      put(small.loupe, -0.98, 0.3, 0.7);
      put(small.scissors, 0.93, 0.13, 2.7);
      put(small.pencil, 1.12, 0.14, 0.5);
      put(small.glue, 1.17, -0.04, -0.5);
      const row = m(-0.2, -0.19);
      put(rack, 0, row);
      put(shrine, 0, -0.475);
      order.forEach((s, i) => {
        if (s === 'pass') stampHome[s].set(0, TOP + 0.002 + REST.pass, -0.479);
        else stampHome[s].set((i - 1) * STEP, TOP + 0.002 + REST.plain, row);
        if (stamps[s].parent === root) stamps[s].position.copy(stampHome[s]);
      });
      pack(narrow);
      lamp.root.updateMatrixWorld();
      stage.lamp.position.setFromMatrixPosition(lamp.root.matrixWorld).add(glow);
    },
  };
}

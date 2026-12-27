// Тело бюрократа: пузо, трещащая рубашка, несходящийся пиджак и руки.
import * as THREE from 'three';
import { mesh, box, cyl, ball, caps, group, bake, canvasTex } from './kit.ts';
import { TOP } from './desk.ts';

const R = new THREE.Vector3(0.56, 0.5, 0.56),
  TAU = Math.PI * 2;
const BUTTONS = [0.62, 0.86, 1.1, 1.34, 1.58, 1.82]; // углы подъёма вдоль середины живота

/** Точка на пузе: x — метры вправо от середины, e — угол подъёма от «носа» пуза вверх. */
function onBelly(x, e, k = 1) {
  const s = Math.sqrt(Math.max(0, 1 - (x / R.x) ** 2)) * k;
  return new THREE.Vector3(x * k, Math.sin(e) * R.y * s, -Math.cos(e) * R.z * s);
}
function stick(obj, x, e, k = 1) {
  const p = onBelly(x, e, k);
  obj.position.copy(p);
  const n = new THREE.Vector3(p.x / R.x ** 2, p.y / R.y ** 2, p.z / R.z ** 2).normalize();
  obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
  return obj;
}
/** Эллипсоид с полюсами на боках: линии рубашки и полы пиджака идут вдоль тела. */
const sideways = (k, thetaStart = 0, thetaLength = Math.PI) =>
  new THREE.SphereGeometry(1, 72, 40, 0, TAU, thetaStart, thetaLength).rotateZ(-Math.PI / 2).scale(R.x * k, R.y * k, R.z * k);

function createBelly(mats) {
  const root = group();
  const shirtTex = canvasTex(2048, 512, (c, w, h) => {
    c.fillStyle = '#f5f2ea';
    c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(110,140,190,.3)';
    for (let y = 4; y < h; y += 14) c.fillRect(0, y, w, 3);
    c.fillStyle = 'rgba(80,75,85,.28)';
    c.fillRect(0, h / 2 - 11, w, 2);
    c.fillRect(0, h / 2 + 10, w, 2); // планка
    for (const e of BUTTONS)
      for (const s of [-1, 1])
        for (let k = -2; k <= 2; k++) {
          // складки, натянутые от пуговиц
          const x = ((0.75 + e / TAU) % 1) * w;
          c.strokeStyle = `rgba(80,75,90,${0.3 - Math.abs(k) * 0.07})`;
          c.lineWidth = 3.5;
          c.beginPath();
          c.moveTo(x, h / 2 + s * 6);
          c.quadraticCurveTo(x + k * 6, h / 2 + s * 34, x + k * 22, h / 2 + s * 82);
          c.stroke();
        }
  });
  root.add(mesh(sideways(1), new THREE.MeshStandardMaterial({ map: shirtTex, roughness: 0.8 })));

  // пуговицы и щели между ними, в которых видно пузо
  const buttons = [];
  BUTTONS.forEach((e, i) => {
    const btn = stick(
      group(
        mesh(cyl(0.0135, 0.0135, 0.007, 20), mats.white, 0, 0, 0, Math.PI / 2),
        mesh(cyl(0.0045, 0.0045, 0.009, 8), mats.dark, 0, 0, 0, Math.PI / 2),
      ),
      0,
      e,
      1.006,
    );
    root.add(btn);
    buttons.push(btn);
    if (!i) return;
    const g = stick(group(), 0, e - 0.12, 1.0),
      rim = mesh(ball(1, 20, 12), mats.dark),
      hole = mesh(ball(1, 20, 12), mats.skin);
    rim.scale.set(0.019, 0.042, 0.003);
    hole.scale.set(0.015, 0.037, 0.008);
    rim.castShadow = hole.castShadow = false;
    g.add(rim, hole);
    root.add(g);
  });
  // галстук, съехавший набок
  const tie = new THREE.BufferGeometry(),
    v = [],
    uv = [],
    idx = [],
    N = 30;
  for (let i = 0; i <= N; i++) {
    const t = i / N,
      e = 2.2 - t * 1.42,
      x = 0.06 + 0.1 * t * t,
      w = t > 0.9 ? 0.052 * (1.001 - (t - 0.9) * 10) : 0.022 + 0.033 * t;
    for (const [s, k] of [
      [-1, 1.008],
      [0, 1.03],
      [1, 1.008],
    ]) {
      const p = onBelly(x + s * w, e, k);
      v.push(p.x, p.y, p.z);
      uv.push(s * 0.5 + 0.5, t * 5);
    }
    if (i)
      for (const o of [0, 1]) {
        const q = i * 3 + o,
          p = q - 3;
        idx.push(p, q, p + 1, p + 1, q, q + 1);
      }
  }
  tie.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  tie.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  tie.setIndex(idx);
  tie.computeVertexNormals();
  root.add(
    cast2(
      new THREE.Mesh(
        tie,
        new THREE.MeshStandardMaterial({
          side: THREE.DoubleSide,
          roughness: 0.5,
          map: canvasTex(
            64,
            64,
            c => {
              c.fillStyle = '#8d1b22';
              c.fillRect(0, 0, 64, 64);
              c.strokeStyle = '#d3a548';
              c.lineWidth = 7;
              c.beginPath();
              c.moveTo(0, 40);
              c.lineTo(64, 14);
              c.stroke();
              c.lineWidth = 2;
              c.beginPath();
              c.moveTo(0, 56);
              c.lineTo(64, 30);
              c.stroke();
            },
            [1, 1],
          ),
        }),
      ),
    ),
  );

  // полы пиджака: две шапочки на боках, между ними — непреодолимые полметра
  const EDGE = 0.27,
    side = new THREE.MeshStandardMaterial({ color: '#3b4259', roughness: 0.9, side: THREE.DoubleSide }),
    lapel = new THREE.MeshStandardMaterial({ color: '#2b3044', roughness: 0.8, side: THREE.DoubleSide });
  const th = Math.acos(EDGE / R.x),
    K = 1.05;
  root.add(mesh(sideways(K, 0, th), side), mesh(sideways(K, Math.PI - th, th), side));
  for (const s of [-1, 1]) {
    const l = new THREE.BufferGeometry(),
      p = [],
      ix = [],
      M = 40; // лацкан сужается к низу
    for (let i = 0; i <= M; i++) {
      const t = i / M,
        e = 2.4 - t * 1.75,
        w = 0.09 * (1 - t) + 0.004;
      const a = onBelly(s * (EDGE - 0.012), e, K + 0.012),
        b = onBelly(s * (EDGE + w), e, K + 0.03);
      p.push(a.x, a.y, a.z, b.x, b.y, b.z);
      if (i) {
        const q = i * 2;
        ix.push(q - 2, q - 1, q, q - 1, q + 1, q);
      }
    }
    l.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    l.setIndex(ix);
    l.computeVertexNormals();
    root.add(mesh(l, lapel));
    const btn = stick(group(mesh(cyl(0.017, 0.017, 0.008, 18), mats.dark, 0, 0, 0, Math.PI / 2)), s * (EDGE + 0.05), 0.75, K + 0.008);
    root.add(btn); // не сойдётся никогда
  }
  root.position.set(0, 0.7, 1.1);
  return { root, buttons };
}
const cast2 = m => {
  m.receiveShadow = true;
  return m;
};

/** Кисть: пальцы обхватывают ручку печати (fist) или лежат на столе. */
function createHand(mats, side, fist) {
  const g = group();
  if (fist) {
    const palm = mesh(ball(0.05, 20, 14), mats.skin, side * 0.022, 0.1, 0.03);
    palm.scale.set(0.95, 0.72, 1.15);
    g.add(palm);
    for (let i = 0; i < 4; i++) {
      const a = -0.5 + i * 0.5;
      g.add(
        mesh(
          caps(0.0135, 0.034),
          mats.skin,
          -side * 0.03 + side * i * 0.006,
          0.072 + i * 0.0165,
          -0.012 - i * 0.002,
          Math.PI / 2 - 0.2,
          0,
          side * (0.5 + a * 0.12),
        ),
      );
    }
    g.add(mesh(caps(0.0145, 0.04), mats.skin, side * 0.012, 0.118, -0.026, 1.2, 0, side * 0.75));
  } else {
    const palm = mesh(ball(0.05, 20, 14), mats.skin, 0, 0.024, 0.02);
    palm.scale.set(1, 0.5, 1.15);
    g.add(palm);
    for (let i = 0; i < 4; i++)
      g.add(
        mesh(
          caps(0.0135, 0.05),
          mats.skin,
          (i - 1.5) * 0.026,
          0.017,
          -0.052 + Math.abs(i - 1.3) * 0.008,
          Math.PI / 2 - 0.12,
          0,
          (i - 1.5) * -0.12,
        ),
      );
    g.add(mesh(caps(0.015, 0.042), mats.skin, side * -0.056, 0.018, 0.0, Math.PI / 2, 0, side * 0.75));
    g.add(mesh(new THREE.TorusGeometry(0.0135, 0.0032, 8, 18), mats.gold, -side * 0.013, 0.018, -0.03)); // казённое кольцо
  }
  return bake(g);
}

/** Рукав от кисти к плечу: сам поворачивается и растягивается. */
class Arm {
  constructor(mats, side, fist, shoulder) {
    this.root = group();
    this.shoulder = shoulder;
    this.fist = fist;
    this.hand = createHand(mats, side, fist);
    this.root.add(this.hand);
    this.sleeve = group(mesh(cyl(0.105, 0.058, 1, 24), mats.jacket, 0, 0.5, 0)); // единичная длина, растягиваем по y
    this.cuff = bake(
      group(mesh(cyl(0.049, 0.045, 0.06, 22), mats.shirt, 0, 0.03, 0), mesh(ball(0.0075, 8, 6), mats.gold, 0, 0.03, -0.049)),
    );
    this.root.add(this.sleeve, this.cuff);
    this.wrist = new THREE.Vector3(fist ? side * 0.03 : 0, fist ? 0.1 : 0.034, fist ? 0.07 : 0.065);
  }
  update() {
    const dir = this.shoulder.clone().sub(this.root.position).sub(this.wrist),
      len = dir.length(),
      q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    this.cuff.position.copy(this.wrist);
    this.cuff.quaternion.copy(q);
    this.sleeve.position.copy(this.wrist).addScaledVector(dir, 0.045);
    this.sleeve.quaternion.copy(q);
    this.sleeve.scale.y = len;
  }
}

export const HAND_REST = { x: 0.27, y: TOP + 0.004, z: 0.36 };

export function createBody(mats) {
  const root = group(),
    belly = createBelly(mats);
  const right = new Arm(mats, 1, true, new THREE.Vector3(0.62, 1.2, 1.36)),
    left = new Arm(mats, -1, false, new THREE.Vector3(-0.62, 1.2, 1.36));
  right.root.position.set(HAND_REST.x, HAND_REST.y, HAND_REST.z);
  left.root.position.set(-0.3, TOP + 0.004, 0.4);
  left.hand.rotation.y = -0.25;
  root.add(belly.root, right.root, left.root);
  right.update();
  left.update();
  const state = { t: 0, fat: 1 };
  return {
    root,
    belly,
    right,
    left,
    state,
    update(dt) {
      state.t += dt;
      const s = Math.sin(state.t * 1.5) * 0.012; // дышит. С трудом.
      belly.root.scale.set(state.fat * (1 + s * 0.6), state.fat * (1 + s), state.fat * (1 + s));
    },
  };
}

/** Насколько можно повернуть голову сидя: рад. За этими пределами видно плечи. */
export const LOOK = { yaw: 0.75, up: 0.3, down: 0.35 };

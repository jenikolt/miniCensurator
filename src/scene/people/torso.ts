// Туловище: одно поле «пузо + бока + грудь + загривок», по нему кроятся рубашка, пиджак, галстук.
import * as THREE from 'three';
import { bake, box, canvasTex, cyl, group, lathe, mesh } from '../kit.ts';
import { type Mats, withGrain } from '../materials.ts';
import { drape, drop, fuse, paint, painted, put, shape, weld } from './sculpt.ts';
import { clamp, mix, smooth } from './pulse.ts';

const TAU = Math.PI * 2;
/** Центр пуза в мире; всё туловище считается от него и дышит вокруг него. */
export const NAVEL = new THREE.Vector3(0, 0.7, 1.1);
const RB: [number, number, number] = [0.56, 0.5, 0.56];
const BUTTONS = [0.62, 0.86, 1.1, 1.34]; // углы подъёма вдоль середины живота
const NECK = 1.93; // угол, на котором кончается грудь и начинается шея

export class Surface {
  field;
  private o: THREE.Vector3; // отсюда поверхность видна целиком
  constructor(up: number, back: number) {
    this.o = new THREE.Vector3(0, 0.25, 0.18 + back * 0.45);
    this.field = fuse(
      0.1,
      drop([0, 0, 0], RB),
      drop([0, 0.27 + up * 0.5, 0.23 + back * 0.5], [0.53, 0.36, 0.36 + back * 0.3]),
      drop([0, 0.44 + up, 0.36 + back], [0.47, 0.27, 0.25]),
      drop([0, 0.57 + up, 0.42 + back], [0.4, 0.14, 0.17]),
    );
  }
  private march(ox: number, dx: number, dy: number, dz: number, lift: number, out: THREE.Vector3): THREE.Vector3 {
    let t = 1.3;
    for (let i = 0; i < 40; i++) {
      const d = this.field(ox + dx * t, this.o.y + dy * t, this.o.z + dz * t);
      t -= d * 0.92;
      if (d < 4e-4) break;
    }
    return out.set(ox + dx * (t + lift), this.o.y + dy * (t + lift), this.o.z + dz * (t + lift));
  }
  /** x — метры вбок от середины, e — угол подъёма: 0 вперёд, π/2 вверх, π назад. */
  at(x: number, e: number, lift = 0, out = new THREE.Vector3()): THREE.Vector3 {
    return this.march(x, 0, Math.sin(e), -Math.cos(e), lift, out);
  }
  /** phi — от бокового полюса (0) к середине (π/2). */
  polar(side: number, phi: number, e: number, lift = 0, out = new THREE.Vector3()): THREE.Vector3 {
    const s = Math.sin(phi);
    return this.march(0, side * Math.cos(phi), Math.sin(e) * s, -Math.cos(e) * s, lift, out);
  }
  /** Угол от середины к боковому полюсу для точки поверхности. */
  phi(p: THREE.Vector3): number {
    const x = Math.abs(p.x),
      y = p.y - this.o.y,
      z = p.z - this.o.z;
    return Math.acos(clamp(x / Math.hypot(x, y, z)));
  }
  /** Угол подъёма e, под которым видна точка пуза с собственным углом beta. */
  angle(beta: number): number {
    return Math.atan2(Math.sin(beta) * RB[1] - this.o.y, this.o.z + Math.cos(beta) * RB[2]);
  }
  normal(p: THREE.Vector3): THREE.Vector3 {
    const h = 1e-3,
      f = this.field;
    return new THREE.Vector3(
      f(p.x + h, p.y, p.z) - f(p.x - h, p.y, p.z),
      f(p.x, p.y + h, p.z) - f(p.x, p.y - h, p.z),
      f(p.x, p.y, p.z + h) - f(p.x, p.y, p.z - h),
    ).normalize();
  }
  /** Поставить предмет на поверхность: его +Z смотрит наружу, +Y — вверх по телу. */
  stick<T extends THREE.Object3D>(o: T, x: number, e: number, lift = 0, turn = 0): T {
    this.at(x, e, lift, o.position);
    const n = this.normal(o.position),
      up = this.at(x, e + 0.03).sub(this.at(x, e - 0.03));
    up.addScaledVector(n, -up.dot(n)).normalize();
    o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(up, n), up, n));
    o.rotateZ(turn);
    return o;
  }
}
/** Углы пуговиц: четыре на пузе, две — по груди к вороту. */
function buttonAngles(s: Surface): number[] {
  const low = BUTTONS.map(b => s.angle(b)),
    a = low.at(-1)!,
    b = NECK - 0.3;
  return [...low, a + (b - a) * 0.5, b];
}
const SPOTS = buttonAngles(new Surface(0, 0)); // для складок на текстуре
/** Кусочно-линейное соответствие: где бы ни встали пуговицы, складки рисунка идут от них. */
function remap(e: number, from: number[], to: number[]): number {
  let i = 1;
  while (i < from.length - 1 && e > from[i]!) i++;
  return mix(to[i - 1]!, to[i]!, (e - from[i - 1]!) / (from[i]! - from[i - 1]!));
}
/** Полы пиджака не сходятся: край идёт широко по пузу и сбегается к шее. */
const edge = (e: number) => mix(mix(0.3, 0.262, smooth(-0.9, 0.6, e)), 0.085, smooth(1.15, NECK, e)) * (1 - smooth(NECK, NECK + 0.22, e));

const SPAN = NECK + 1.1; // рубашка: от −0.9 до чуть выше ворота
/** Полуширина рубашки: на три пальца заходит под полу. */
const under = (e: number) => Math.max(edge(e), 0.05) + 0.035;

function shirtTexture(): THREE.CanvasTexture {
  return canvasTex(1024, 1024, (c, w, h) => {
    // x — поперёк (±0.4 м), y — снизу вверх
    c.fillStyle = '#f6f2e8';
    c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(104,132,182,.34)';
    for (let x = 6; x < w; x += 26) c.fillRect(x, 0, 5, h);
    c.fillStyle = 'rgba(160,70,70,.16)';
    for (let x = 19; x < w; x += 26) c.fillRect(x, 0, 2, h);
    c.fillStyle = '#f6f2e8';
    c.fillRect(w / 2 - 22, 0, 44, h);
    c.fillStyle = 'rgba(80,75,85,.4)';
    for (const x of [-22, 21]) c.fillRect(w / 2 + x, 0, 2, h);
    c.setLineDash([7, 6]);
    c.strokeStyle = 'rgba(80,75,85,.45)';
    c.lineWidth = 1.6;
    for (const x of [-17, 17]) {
      c.beginPath();
      c.moveTo(w / 2 + x, 0);
      c.lineTo(w / 2 + x, h);
      c.stroke();
    }
    c.setLineDash([]);
    for (const e of SPOTS)
      for (const s of [-1, 1])
        for (let k = -2; k <= 2; k++) {
          // складки, натянутые от пуговиц
          const y = h * (1 - (e + 0.9) / SPAN),
            g = c.createLinearGradient(w / 2, 0, w / 2 + s * 190, 0);
          g.addColorStop(0, `rgba(84,74,92,${0.46 - Math.abs(k) * 0.11})`);
          g.addColorStop(1, 'rgba(84,74,92,0)');
          c.strokeStyle = g;
          c.lineWidth = 6 - Math.abs(k);
          c.beginPath();
          c.moveTo(w / 2 + s * 12, y);
          c.quadraticCurveTo(w / 2 + s * 70, y + k * 9, w / 2 + s * 190, y + k * 34);
          c.stroke();
        }
  });
}
function tieTexture(): THREE.CanvasTexture {
  return canvasTex(
    128,
    128,
    c => {
      c.fillStyle = '#8d1b22';
      c.fillRect(0, 0, 128, 128);
      for (const [y, l, s] of [
        [84, 15, '#d3a548'],
        [112, 4, '#d3a548'],
        [50, 5, '#5e1016'],
      ] as const)
        for (const o of [-128, 0, 128]) {
          c.strokeStyle = s;
          c.lineWidth = l;
          c.beginPath();
          c.moveTo(-10, y + o + 4);
          c.lineTo(138, y + o - 54);
          c.stroke();
        }
    },
    [1, 1],
  );
}

export interface Torso {
  root: THREE.Group;
  buttons: THREE.Object3D[];
  crumbs: THREE.Object3D;
  surface: Surface;
  /** 0 — широкий экран, 1 — телефон: камера выше и дальше, грудь и ворот отходят назад. */
  fit(narrow: number): void;
}

export function createTorso(mats: Mats): Torso {
  const root = group();
  root.position.copy(NAVEL);
  let surface = new Surface(0, 0);

  const jacket = withGrain(mats.jacket.clone(), 'wool'),
    lapel = withGrain(mats.lapel.clone(), 'wool');
  jacket.side = lapel.side = THREE.DoubleSide;
  const shirtMat = withGrain(new THREE.MeshStandardMaterial({ map: shirtTexture(), roughness: 0.85 }), 'cotton');
  const empty = () => new THREE.BufferGeometry();
  const shirt = mesh(empty(), shirtMat),
    coat = mesh(empty(), jacket),
    lapels = mesh(empty(), lapel),
    tie = mesh(empty(), new THREE.MeshStandardMaterial({ roughness: 0.55, side: THREE.DoubleSide, map: tieTexture() })),
    gaps = mesh(empty(), withGrain(painted(0.6), 'skin')),
    bits = mesh(empty(), painted(0.45)),
    crumbs = mesh(empty(), painted(0.8));
  tie.castShadow = gaps.castShadow = bits.castShadow = crumbs.castShadow = lapels.castShadow = false;
  crumbs.visible = false;
  root.add(shirt, coat, lapels, tie, gaps, bits, crumbs);

  const buttonGeo = weld(
    ...[
      paint(lathe([[0, 0.002], [0.0095, 0.002], [0.0115, 0.0045], [0.0135, 0.0045], [0.0145, 0.0015], [0.0135, 0]], 14), '#f3ecdc'), // prettier-ignore
      ...[0, 1, 2, 3].map(i =>
        paint(
          put(
            new THREE.CircleGeometry(0.0019, 6).rotateX(-Math.PI / 2).translate(0, 0.0012, 0),
            Math.cos(i * 1.571 + 0.78) * 0.0042,
            0.002,
            Math.sin(i * 1.571 + 0.78) * 0.0042,
          ),
          '#4a3428',
        ),
      ),
      paint(put(new THREE.BoxGeometry(0.0085, 0.001, 0.0015), 0, 0.0032, 0, 0, 0.78), '#8d8272'),
      paint(put(new THREE.BoxGeometry(0.0085, 0.001, 0.0015), 0, 0.0034, 0, 0, -0.78), '#8d8272'),
    ],
  ).rotateX(Math.PI / 2);
  const buttonMat = painted(0.35);
  const buttons = SPOTS.map(() => {
    const b = shape(buttonGeo, buttonMat);
    b.castShadow = false;
    root.add(b);
    return b;
  });
  const swap = (m: THREE.Mesh, g: THREE.BufferGeometry) => {
    m.geometry.dispose();
    m.geometry = g;
  };

  function sew(s: Surface): void {
    surface = s;
    const spots = buttonAngles(s),
      ends = (list: number[]) => [-0.9, ...list, -0.9 + SPAN],
      [here, drawn] = [ends(spots), ends(SPOTS)];
    swap(
      shirt,
      drape(54, 26, (u, v, p) => {
        const e = -0.9 + u * SPAN,
          x = (v - 0.5) * 2 * under(e);
        let lift = 0;
        lift -= 0.009 * smooth(edge(e) - 0.02, edge(e) + 0.015, Math.abs(x)); // край прячется под полу
        for (const q of spots) {
          // пуговица держит, между пуговицами распирает
          const de = (e - q) / 0.05;
          lift -= 0.004 * Math.exp(-de * de - (x / 0.05) ** 2);
        }
        s.at(x, e, lift, p);
      }, (u, v) => [0.5 + ((v - 0.5) * 2 * under(-0.9 + u * SPAN)) / 0.8, (remap(-0.9 + u * SPAN, here, drawn) + 0.9) / SPAN]), // prettier-ignore
    );
    // пиджак: от края полы к боковому полюсу, за спиной половинки сходятся
    const half = (side: number) => {
      const N = 76,
        hem = new THREE.Vector3(),
        cache = new Map<number, number>();
      return drape(
        N,
        15,
        (u, v, p) => {
          const e = -0.9 + u * TAU;
          let phi = cache.get(u);
          if (phi === undefined) {
            cache.set(u, (phi = s.phi(s.at(edge(e), e, 0, hem))));
          }
          const t = v * v * 0.35 + v * 0.65,
            fold = 0.004 * Math.sin(e * 9 + v * 7) * v * (1 - v);
          s.polar(side, phi * (1 - t), e, v === 0 ? 0.008 : 0.022 + fold, p);
        },
        (u, v) => [u * 5, v * 1.2],
        side < 0,
      );
    };
    swap(coat, weld(half(1), half(-1)));
    // лацканы: лента вдоль края с уступом у ворота
    const flap = (side: number) => {
      const ribbon = (from: number, to: number, width: (t: number) => number, lift: number) =>
        drape(
          36,
          4,
          (u, v, p) => {
            const e = mix(from, to, u);
            s.at(
              side * (edge(e) - 0.006 * smooth(0, 0.3, u) + width(u) * v),
              e,
              0.01 + (0.016 + lift + Math.sin(v * Math.PI) * 0.009 - (v === 1 ? 0.006 : 0)) * smooth(0, 0.2, u),
              p,
            );
          },
          (u, v) => [u * 2.5, v * 0.3],
          side > 0,
        );
      return [
        ribbon(0.42, 1.54, t => 0.001 + 0.093 * smooth(0, 1, t) ** 0.8, 0),
        ribbon(1.47, NECK + 0.04, t => mix(0.02, 0.068, smooth(0, 0.22, t)), 0.005), // между ними — уступ
      ];
    };
    swap(lapels, weld(...flap(1), ...flap(-1)));
    // галстук съехал набок
    const knot = NECK - 0.13;
    swap(
      tie,
      weld(
        drape(
          40,
          6,
          (u, v, p) => {
            const e = mix(knot, 0.5, u),
              w = u > 0.9 ? 0.0505 * (1.001 - (u - 0.9) * 10) : 0.019 + 0.035 * u,
              a = v * 2 - 1;
            s.at(0.012 + 0.125 * smooth(0, 1, u) + a * w, e, 0.009 + 0.012 * (1 - a * a) + 0.003 * Math.sin(u * 17), p);
          },
          (u, v) => [v, u * 6],
          true,
        ),
        // узел
        drape(
          8,
          12,
          (u, v, p) => {
            const a = v * TAU,
              r = 0.026 * Math.sin(0.35 + u * 2.3);
            s.at(0.01 + Math.cos(a) * r * 1.05, knot + 0.03 - u * 0.1, 0.012 + Math.max(-0.2, Math.sin(a)) * r * 0.85, p);
          },
          (u, v) => [v, u * 0.5 + 0.2],
          true,
        ),
      ),
    );
    // щели между пуговицами, а в них — пузо
    const holes = spots.slice(1).flatMap((e, i) => {
      const a = spots[i]!,
        mid = (a + e) / 2,
        len = Math.min((e - a) * 0.33, 0.085),
        wide = [0.013, 0.017, 0.019, 0.016, 0.009][i]!,
        lens = (k: number, lift: number, bulge: number) =>
          drape(12, 6, (u, v, p) => {
            const q = u * 2 - 1,
              r = v * 2 - 1;
            s.at(r * wide * k * Math.cos((q * Math.PI) / 2) ** 0.8, mid + q * len * k, lift + bulge * (1 - q * q) * (1 - r * r), p);
          });
      const flesh = new THREE.Color(mats.skin.color);
      return [paint(lens(1.22, 0.0035, 0), '#5a4038'), paint(lens(1, 0.0042, 0.008), flesh)];
    });
    swap(gaps, weld(...holes));
    buttons.forEach((b, i) => s.stick(b, 0, spots[i]!, 0.003, i));
    // мелочь на груди: карман с карандашами, значок, пуговицы пиджака, которым не сойтись
    const bag = group(),
      own = (o: THREE.Object3D, x: number, e: number, lift: number, turn = 0) => bag.add(s.stick(o, x, e, lift, turn));
    const dye = (g: THREE.BufferGeometry, c: THREE.ColorRepresentation) => new THREE.Mesh(paint(g.index ? g.toNonIndexed() : g, c));
    const cloth = new THREE.Color(mats.jacket.color).multiplyScalar(0.62);
    for (const k of [-1, 1]) own(dye(cyl(0.017, 0.017, 0.008, 18).rotateX(Math.PI / 2), '#241a16'), k * (edge(0.62) + 0.045), 0.62, 0.028);
    own(dye(box(0.092, 0.022, 0.01, 0.004), cloth), -0.275, 1.12, 0.028, -0.12);
    own(dye(cyl(0.0042, 0.0042, 0.05, 8), '#a3201d'), -0.262, 1.165, 0.026);
    own(dye(cyl(0.0042, 0.0042, 0.04, 8), '#1c4fa3'), -0.282, 1.16, 0.026, 0.12);
    own(dye(box(0.004, 0.03, 0.004, 0.0015), '#e0b04a'), -0.282, 1.13, 0.036, 0.12);
    own(dye(cyl(0.013, 0.013, 0.005, 20).rotateX(Math.PI / 2), '#e0b04a'), 0.225, 1.4, 0.038);
    own(dye(cyl(0.0095, 0.0095, 0.007, 20).rotateX(Math.PI / 2), '#a3201d'), 0.225, 1.4, 0.038);
    swap(bits, gather(bag));
    // крошки после пирожка
    const plate = group();
    for (let i = 0; i < 22; i++) {
      const c = dye(new THREE.DodecahedronGeometry(0.0022 + (i % 4) * 0.0011), i % 3 ? '#c98235' : '#8e5420');
      plate.add(s.stick(c, Math.sin(i * 12.9) * 0.13, 0.55 + 0.42 * Math.abs(Math.sin(i * 7.7)), 0.004, i));
    }
    swap(crumbs, gather(plate));
  }
  sew(surface);

  // ворот, шея и её скромное продолжение
  const collar = bake(
    group(
      mesh(lathe([[0.1, 0], [0.098, 0.05], [0.092, 0.056], [0.09, 0]], 28), mats.shirt), // prettier-ignore
      mesh(cyl(0.082, 0.09, 0.14, 24), mats.skin, 0, 0.02, 0),
      mesh(new THREE.SphereGeometry(0.082, 20, 8, 0, TAU, 0, Math.PI / 2).scale(1, 0.25, 1), mats.skin, 0, 0.09, 0),
    ),
  );
  root.add(collar);
  let fitted = 0;
  const place = (n: number) => {
    collar.position.set(0, 0.68 + 0.05 * n, 0.44 + 0.34 * n);
    collar.rotation.x = -0.25;
  };
  place(0);
  return {
    root,
    buttons,
    crumbs,
    get surface() {
      return surface;
    },
    fit(n) {
      if (Math.abs(n - fitted) < 0.04 && n !== 0 && n !== 1) return;
      if (n === fitted) return;
      fitted = n;
      sew(new Surface(0.05 * n, 0.34 * n));
      place(n);
    },
  };
}
/** Собрать раскрашенные меши группы в одну геометрию. */
function gather(bag: THREE.Object3D): THREE.BufferGeometry {
  bag.updateMatrixWorld(true);
  const list: THREE.BufferGeometry[] = [];
  bag.traverse(o => {
    if (o instanceof THREE.Mesh) list.push((o.geometry as THREE.BufferGeometry).clone().applyMatrix4(o.matrixWorld));
  });
  return weld(...list);
}

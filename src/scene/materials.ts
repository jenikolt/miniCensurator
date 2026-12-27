// Материалы и загрузка текстур. Владелец — художник. Таблица и примеры — docs/ART.md.
import * as THREE from 'three';
import deskJpg from '../assets/tex/desk.jpg';
import floorJpg from '../assets/tex/floor.jpg';
import oakJpg from '../assets/tex/oak.jpg';
import { grainTexture, LAYER } from './grain.ts';

const loader = new THREE.TextureLoader();
export const pending: Promise<unknown>[] = [];
function load(src: string, rx: number, ry: number, rot = 0): THREE.Texture {
  let done!: () => void;
  pending.push(new Promise<void>(r => (done = r)));
  const t = loader.load(src, done, undefined, done);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.rotation = rot;
  t.anisotropy = 8;
  return t;
}

interface Grain {
  layer: keyof typeof LAYER;
  /** Повторов узора на метр. */
  scale: number;
  /** Рельеф, мелкий узор в цвете. */
  bump: number;
  fine: number;
  /** Крупные пятна: повторов на метр, сила в цвете, сила в шероховатости. */
  cloud: number;
  blot: number;
  rough: number;
  /** Потёртость кромок 0…1. */
  wear?: number;
  /** Ворс или просвет кожи на краю силуэта: цвет и крутизна. */
  rim?: [string, number, number];
}
const PRESETS = {
  felt: { layer: 'felt', scale: 7, bump: 0.26, fine: 0.55, cloud: 1.3, blot: 0.3, rough: 0.1, rim: ['#7fae84', 0.16, 3] },
  velvet: { layer: 'felt', scale: 6, bump: 0.35, fine: 0.35, cloud: 1.6, blot: 0.45, rough: 0.1, rim: ['#ff9a80', 0.3, 2.2] },
  wool: { layer: 'twill', scale: 5, bump: 0.4, fine: 0.3, cloud: 2, blot: 0.25, rough: 0.08, rim: ['#8f9ac0', 0.16, 2.6] },
  cotton: { layer: 'twill', scale: 14, bump: 0.12, fine: 0.06, cloud: 3, blot: 0.05, rough: 0.05, rim: ['#ffffff', 0.05, 3] },
  leather: { layer: 'pebble', scale: 7, bump: 0.5, fine: 0.25, cloud: 2, blot: 0.3, rough: 0.35, wear: 0.4 },
  skin: { layer: 'pebble', scale: 14, bump: 0.12, fine: 0.05, cloud: 7, blot: 0.12, rough: 0.12, rim: ['#ff5a38', 0.3, 2.2] },
  hair: { layer: 'twill', scale: 9, bump: 0.5, fine: 0.4, cloud: 6, blot: 0.3, rough: 0.15, rim: ['#c98a5a', 0.14, 3] },
  wood: { layer: 'lacquer', scale: 2.2, bump: 0.1, fine: 0.12, cloud: 1.1, blot: 0.28, rough: 0.3, wear: 1 },
  metal: { layer: 'lacquer', scale: 5, bump: 0.08, fine: 0.2, cloud: 2.6, blot: 0.14, rough: 0.3, wear: 0.5 },
  enamel: { layer: 'lacquer', scale: 4, bump: 0.07, fine: 0.08, cloud: 3, blot: 0.12, rough: 0.2, wear: 0.4 },
  paper: { layer: 'fibre', scale: 7, bump: 0.12, fine: 0.07, cloud: 3, blot: 0.08, rough: 0.05 },
  plaster: { layer: 'fibre', scale: 2.4, bump: 0.3, fine: 0.08, cloud: 0.7, blot: 0.14, rough: 0.05 },
} satisfies Record<string, Grain>;
export type GrainName = keyof typeof PRESETS;

/** Фактура по метрам детали: годится любому MeshStandardMaterial, развёртка не нужна. */
export function withGrain<T extends THREE.MeshStandardMaterial>(mat: T, name: GrainName, strength = 1): T {
  const g: Grain = PRESETS[name],
    [c, k, p] = g.rim ?? ['#000000', 0, 1],
    rim = new THREE.Color(c).multiply(mat.color).lerp(new THREE.Color(c), 0.25).multiplyScalar(k);
  const v = new Float32Array([
    LAYER[g.layer], g.scale, g.bump * strength, g.fine * strength,
    g.cloud, g.blot * strength, g.rough * strength, g.wear ?? 0,
    rim.r, rim.g, rim.b, p,
  ]); // prettier-ignore
  mat.defines = { ...mat.defines, GRAIN: '' };
  mat.onBeforeCompile = sh => {
    sh.uniforms.tGrain = { value: grainTexture() };
    sh.uniforms.uGrain = { value: v };
  };
  mat.customProgramCacheKey = () => 'grain';
  return mat;
}

type Extra = THREE.MeshStandardMaterialParameters;
const std = (color: string, roughness = 0.7, extra: Extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
const surf = (name: GrainName, color: string, roughness: number, extra: Extra = {}, k = 1) =>
  withGrain(std(color, roughness, extra), name, k);

/** Лист документа: светлота почти не зависит от часа, остаются мягкие тени от рук. */
export function sheetMaterial(map: THREE.Texture, extra: Extra = {}): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.92, ...extra });
  m.defines = { ...m.defines, SHEET: '' };
  return m;
}

let contactMat: THREE.MeshBasicMaterial | undefined;
/** Мягкое пятно тени под предметом. Класть на 1–2 мм выше поверхности; w и d — размер основания предмета. */
export function contact(w: number, d: number, x = 0, y = 0, z = 0, ry = 0, spread = 0.045): THREE.Mesh {
  if (!contactMat) {
    const S = 64,
      px = new Uint8Array(S * S * 4);
    for (let i = 0; i < S * S; i++) {
      const q = (v: number) => Math.max(0, Math.abs((v + 0.5) / S - 0.5) * 2 - 0.45) / 0.55,
        t = Math.max(0, 1 - Math.hypot(q(i % S), q(Math.floor(i / S))));
      px[i * 4 + 3] = 150 * t * t * (3 - 2 * t);
    }
    const map = new THREE.DataTexture(px, S, S);
    map.magFilter = THREE.LinearFilter;
    map.minFilter = THREE.LinearMipmapLinearFilter;
    map.generateMipmaps = true;
    map.needsUpdate = true;
    contactMat = new THREE.MeshBasicMaterial({
      color: '#0b0604',
      map,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    });
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w + spread * 2, d + spread * 2).rotateX(-Math.PI / 2), contactMat);
  m.position.set(x, y, z);
  m.rotation.y = ry;
  return m;
}

export function createMaterials() {
  return {
    // дерево
    desk: surf('wood', '#d9b9a4', 0.34, { map: load(deskJpg, 1, 1) }),
    floor: surf('wood', '#b8a898', 0.5, { map: load(floorJpg, 4, 4) }),
    oak: surf('wood', '#a87444', 0.5, { map: load(oakJpg, 1, 1) }),
    // ткань и кожа
    felt: surf('felt', '#305b47', 0.95),
    leather: surf('felt', '#305b47', 0.95), // старое имя сукна стола
    hide: surf('leather', '#5a2c1c', 0.5),
    velvet: surf('velvet', '#8e1a1c', 0.9),
    wool: surf('wool', '#343a50', 0.95),
    jacket: surf('wool', '#343a50', 0.95),
    lapel: surf('wool', '#272c3f', 0.9),
    skirt: surf('wool', '#6b2338', 0.95),
    shirt: surf('cotton', '#f4f1ea', 0.85),
    blouse: surf('cotton', '#efe3ea', 0.7),
    // люди
    skin: surf('skin', '#e6a182', 0.55),
    skinFair: surf('skin', '#efbf9f', 0.58),
    hair: surf('hair', '#5a2a17', 0.42),
    lips: std('#b3182c', 0.32),
    shoe: std('#1a1416', 0.22),
    // металл
    brass: surf('metal', '#d2a04a', 0.3, { metalness: 0.92 }),
    gold: surf('metal', '#dcaa4a', 0.4, { metalness: 0.7 }),
    chrome: surf('metal', '#d6d8d6', 0.16, { metalness: 1 }, 0.5),
    iron: surf('metal', '#4a4a4c', 0.5, { metalness: 0.8 }),
    // лак, эмаль, стекло
    black: surf('enamel', '#17161a', 0.26),
    enamel: surf('enamel', '#141318', 0.16),
    enamelWhite: surf('enamel', '#efe9da', 0.22),
    enamelRed: surf('enamel', '#9c1c1a', 0.24),
    green: surf('enamel', '#1e5b40', 0.34),
    glass: std('#d3ebdf', 0.05, { transparent: true, opacity: 0.3 }),
    tea: std('#8a3408', 0.12, { transparent: true, opacity: 0.88 }),
    // бумага и прочее
    white: surf('paper', '#f3eee2', 0.8),
    paper: surf('paper', '#f1ead9', 0.9),
    paperOld: surf('paper', '#d9c294', 0.95, {}, 2),
    plaster: surf('plaster', '#e6dcc6', 0.95),
    red: surf('paper', '#a3201d', 0.75),
    dark: std('#241a16', 0.8),
    leaf: std('#2f6a35', 0.42, { side: THREE.DoubleSide }),
    rubber: std('#2b2523', 0.85),
  };
}

export type Mats = ReturnType<typeof createMaterials>;

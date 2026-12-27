// Материалы и загрузка текстур. Владелец — художник.
import * as THREE from 'three';
import deskJpg from '../assets/tex/desk.jpg';
import floorJpg from '../assets/tex/floor.jpg';
import oakJpg from '../assets/tex/oak.jpg';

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
  t.anisotropy = 4;
  return t;
}

const std = (color: string, roughness = 0.7, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });

export function createMaterials() {
  return {
    desk: std('#d9b9a4', 0.38, { map: load(deskJpg, 1, 1) }),
    floor: std('#b8a898', 0.55, { map: load(floorJpg, 4, 4) }),
    oak: std('#8f6238', 0.55, { map: load(oakJpg, 1, 1) }),
    leather: std('#24513c', 0.62),
    brass: std('#d8a743', 0.28, { metalness: 0.9 }),
    gold: std('#e0b04a', 0.36, { metalness: 0.75 }),
    black: std('#17161a', 0.32),
    dark: std('#241a16', 0.8),
    white: std('#f3eee2', 0.7),
    red: std('#a3201d', 0.75),
    skin: std('#e9a889', 0.55),
    shirt: std('#f4f1ea', 0.75),
    jacket: std('#3a3f52', 0.85),
    glass: std('#bfe0d0', 0.08, { transparent: true, opacity: 0.35 }),
    tea: std('#7a2f0c', 0.15, { transparent: true, opacity: 0.88 }),
    green: std('#1e6b43', 0.25),
    plaster: std('#e6dcc6', 0.95),
  };
}


export type Mats = ReturnType<typeof createMaterials>;

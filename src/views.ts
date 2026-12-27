import type { Vector3 } from 'three';
import { DOC, TOP } from './scene/desk.ts';

export interface ViewPose {
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
  /** Сдвиг центра кадра в долях экрана. */
  ox?: number;
  oy?: number;
}
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** 0 — широкий экран, 1 — вертикальный телефон. */
export const narrowness = (aspect: number): number => clamp01((1.35 - aspect) / 0.75);

export function roomView(aspect: number): ViewPose {
  const n = narrowness(aspect);
  return { pos: [0, mix(1.72, 1.86, n), mix(1.5, 1.74, n)], target: [0, mix(0.66, 0.56, n), -1.2], fov: mix(61, 71, n) };
}

/** Камера над документом: лист целиком вписан в свободный от панели прямоугольник. */
export function docView(w: number, h: number, free: Rect): ViewPose {
  const fov = 38,
    pitch = (72 * Math.PI) / 180,
    tan = Math.tan((fov * Math.PI) / 360);
  const need = Math.max(((DOC.h + 0.05) * h) / free.h, ((DOC.w + 0.05) * h) / free.w);
  const d = need / (2 * tan);
  return {
    pos: [DOC.x, TOP + Math.sin(pitch) * d, DOC.z + Math.cos(pitch) * d],
    target: [DOC.x, TOP, DOC.z],
    fov,
    ox: (free.x + free.w / 2) / w - 0.5,
    oy: (free.y + free.h / 2) / h - 0.5,
  };
}

export function drawerView(aspect: number): ViewPose {
  const n = narrowness(aspect);
  return { pos: [0.88, mix(1.42, 1.62, n), mix(1.0, 1.08, n)], target: [0.88, 0.62, 0.62], fov: mix(44, 52, n) };
}

export function phoneView(p: Vector3, aspect: number): ViewPose {
  const n = narrowness(aspect);
  return {
    pos: [mix(0.25, 0.12, n), mix(1.35, 1.55, n), mix(0.85, 1.15, n)],
    target: [p.x - 0.05, TOP + 0.02, p.z],
    fov: mix(42, 52, n),
    oy: -0.08,
  };
}

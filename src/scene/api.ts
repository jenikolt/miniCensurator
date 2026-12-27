// Что сцена обещает игре. Меняет только ведущий; владельцы модулей соблюдают точно (лишнее поле — можно).
import type * as THREE from 'three';
import type { Shape } from '../types.ts';

type G = THREE.Object3D;
export interface Room {
  root: G;
  door: G; // вращение rotation.y 0…1.65
  /** t = 0 утро … 1 вечер. */
  setDaylight(t: number): void;
  update?(dt: number): void;
}
export interface Clock {
  root: G;
  bird: G; // кукушка, выезжает по z от −0.06 до 0.14
  /** minutes — от полуночи; возвращает фазу маятника −1…1 для «тик-так». */
  set(minutes: number, dt: number): number;
}
export interface Desk {
  root: G;
  drawer: G; // z: 0.215 закрыт, 0.6 открыт
  trayIn: G;
  trayOut: G;
  phone: { root: G; handset: G };
  lamp: { root: G; shade: THREE.MeshStandardMaterial; bulb: G };
  stamps: Record<Shape, G>; // начало координат — центр резинки снизу
  stampHome: Record<Exclude<Shape, 'approve'>, THREE.Vector3>; // место на столе
  approveHome: THREE.Vector3; // место в ящике
  dusty: G;
  web: G;
  bell: G;
  lunch: G;
  pie: G;
  teaCup: G;
  /** 0 — широкий экран, 1 — вертикальный телефон: предметы ближе к центру. */
  layout(narrow: number): void;
}
export interface ArmLike {
  root: G; // точка печати (правая) или ладони (левая)
  /** Пересчитать рукав после переноса root. */
  update(): void;
}
export interface Body {
  root: G;
  belly: { root: G; buttons: G[] };
  right: ArmLike;
  left: ArmLike;
  state: { t: number; fat: number };
  update(dt: number): void;
  reset?(): void;
}
/** Пневмопочта: капсула прилетает и отдаёт бумажку. */
export interface Tube {
  root: G;
  layout(narrow: number): void;
  /** Капсула со стуком прилетела; промис — когда её можно открыть. */
  deliver(): Promise<void>;
  reset(): void;
}

// Маленький планировщик анимаций. Всё время в игре идёт через него,
// поэтому пауза и перезапуск — это просто «не тикать» и clear().
export const ease = {
  linear: t => t,
  inOut: t => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
  out: t => 1 - (1 - t) ** 3,
  in: t => t * t * t,
  back: t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2,
};

export class Tweens {
  constructor() { this.list = new Set(); }
  get busy() {
    for (const t of this.list) if (t.fn) return true;
    return false;
  }
  /** Промис выполнится по окончании; после clear() он не выполнится никогда. */
  run(duration, fn, easing = ease.inOut) {
    return new Promise(resolve => this.list.add({ t: 0, duration, fn, easing, resolve }));
  }
  wait(seconds) { return this.run(seconds, null); }
  /** Перенос объекта: to = {x,y,z,rx,ry,rz}, arc — высота дуги. */
  move(obj, to, duration, { easing = ease.inOut, arc = 0 } = {}) {
    const p = obj.position, r = obj.rotation;
    const from = { x: p.x, y: p.y, z: p.z, rx: r.x, ry: r.y, rz: r.z };
    const end = { ...from, ...to };
    const mix = (k, e) => from[k] + (end[k] - from[k]) * e;
    return this.run(duration, (e, raw) => {
      p.set(mix('x', e), mix('y', e) + Math.sin(raw * Math.PI) * arc, mix('z', e));
      r.set(mix('rx', e), mix('ry', e), mix('rz', e));
    }, easing);
  }
  tick(dt) {
    for (const t of [...this.list]) {
      if (!this.list.has(t)) continue;
      t.t = Math.min(t.t + dt, t.duration);
      const raw = t.duration ? t.t / t.duration : 1;
      if (t.fn) t.fn(t.easing(raw), raw);
      if (raw >= 1) { this.list.delete(t); t.resolve(); }
    }
  }
  clear() { this.list.clear(); }
}

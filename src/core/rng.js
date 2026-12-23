// Детерминированный генератор: один seed — один и тот же документ.
export class Rng {
  constructor(seed = (Math.random() * 2 ** 32) >>> 0) { this.s = seed >>> 0; }
  next() {
    let t = (this.s = (this.s + 0x6d2b79f5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  }
  float(a = 0, b = 1) { return a + (b - a) * this.next(); }
  int(a, b) { return Math.floor(this.float(a, b + 1)); }
  chance(p) { return this.next() < p; }
  pick(list) { return list[Math.floor(this.next() * list.length)]; }
  shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = this.int(0, i); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  sample(list, n) { return this.shuffle(list).slice(0, n); }
}

/** «Мешок»: выдаёт все элементы по разу, потом перемешивает заново. */
export class Bag {
  constructor(items, rng) { this.items = items; this.rng = rng; this.rest = []; }
  draw() {
    if (!this.rest.length) {
      this.rest = this.rng.shuffle(this.items);
      if (this.rest.length > 1 && this.rest.at(-1) === this.last) this.rest.reverse();
    }
    return (this.last = this.rest.pop());
  }
}

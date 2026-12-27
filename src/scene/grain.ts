// Фактуры, посчитанные при старте: пять слоёв 256×256 в одной текстуре-массиве.
// R, G — наклон рельефа, B — мелкий узор, A — крупные пятна. Все слои бесшовные.
import * as THREE from 'three';

const N = 256,
  MASK = N - 1;
export const LAYER = { felt: 0, twill: 1, lacquer: 2, pebble: 3, fibre: 4 } as const;

function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

/** Бесшовный шум: решётка n×n, сглаженная интерполяция; прибавляется к out с весом k. */
function addNoise(out: Float32Array, n: number, k: number, rnd: () => number): void {
  const lat = Float32Array.from({ length: n * n }, () => rnd() - 0.5),
    i0 = new Uint16Array(N),
    i1 = new Uint16Array(N),
    w = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const p = (i * n) / N,
      c = Math.floor(p),
      t = p - c;
    i0[i] = c;
    i1[i] = (c + 1) % n;
    w[i] = t * t * (3 - 2 * t);
  }
  for (let y = 0; y < N; y++) {
    const a = i0[y]! * n,
      b = i1[y]! * n,
      v = w[y]!;
    for (let x = 0; x < N; x++) {
      const l = i0[x]!,
        r = i1[x]!,
        u = w[x]!;
      const top = lat[a + l]! + (lat[a + r]! - lat[a + l]!) * u,
        bot = lat[b + l]! + (lat[b + r]! - lat[b + l]!) * u;
      out[y * N + x]! += (top + (bot - top) * v) * k;
    }
  }
}

/** Штрихи: волоски сукна или царапины лака. */
function strokes(out: Float32Array, count: number, len: number, k: number, rnd: () => number): void {
  for (let i = 0; i < count; i++) {
    let x = rnd() * N,
      y = rnd() * N,
      a = rnd() * Math.PI * 2;
    const turn = ((rnd() - 0.5) * 1.4) / len,
      v = k * (rnd() * 1.5 - 0.5),
      n = len * (0.5 + rnd());
    for (let j = 0; j < n; j++) {
      out[(y & MASK) * N + (x & MASK)]! += v;
      x += Math.cos(a) + N;
      y += Math.sin(a) + N;
      a += turn;
    }
  }
}

const PAINT: Record<keyof typeof LAYER, (h: Float32Array, rnd: () => number) => void> = {
  felt: (h, r) => {
    addNoise(h, 64, 0.35, r);
    strokes(h, 3600, 13, 0.3, r);
  },
  twill: (h, r) => {
    addNoise(h, 128, 0.35, r);
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) h[y * N + x]! += 0.3 * Math.sin(((x + y) * Math.PI) / 8) + 0.14 * Math.sin(((x - y) * Math.PI) / 4);
  },
  lacquer: (h, r) => {
    addNoise(h, 32, 0.22, r);
    strokes(h, 90, 70, 0.3, r);
  },
  pebble: (h, r) => {
    // ячейки кожи: чем ближе ко второму соседу, тем глубже борозда
    const C = 32,
      S = N / C,
      px = Float32Array.from({ length: C * C }, () => r()),
      py = Float32Array.from({ length: C * C }, () => r());
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const cx = Math.floor(x / S),
          cy = Math.floor(y / S);
        let a = 9,
          b = 9;
        for (let j = -1; j < 2; j++)
          for (let i = -1; i < 2; i++) {
            const k = ((cy + j + C) % C) * C + ((cx + i + C) % C),
              dx = cx + i + px[k]! - x / S,
              dy = cy + j + py[k]! - y / S,
              d = dx * dx + dy * dy;
            if (d < a) ((b = a), (a = d));
            else if (d < b) b = d;
          }
        h[y * N + x] = Math.min(1, (Math.sqrt(b) - Math.sqrt(a)) * 2.2) - 0.6;
      }
  },
  fibre: (h, r) => {
    addNoise(h, 128, 0.5, r);
    addNoise(h, 32, 0.35, r);
    strokes(h, 700, 16, 0.16, r);
  },
};

let shared: THREE.DataArrayTexture | undefined;
export function grainTexture(): THREE.DataArrayTexture {
  if (shared) return shared;
  const names = Object.keys(LAYER) as (keyof typeof LAYER)[],
    data = new Uint8Array(N * N * 4 * names.length),
    to8 = (v: number) => Math.max(0, Math.min(255, Math.round(128 + v * 127)));
  for (const name of names) {
    const rnd = lcg(977 + LAYER[name] * 131),
      h = new Float32Array(N * N),
      cloud = new Float32Array(N * N);
    PAINT[name](h, rnd);
    for (const [n, k] of [
      [4, 0.9],
      [8, 0.55],
      [16, 0.35],
      [32, 0.2],
    ] as const)
      addNoise(cloud, n, k, rnd);
    let o = LAYER[name] * N * N * 4;
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const row = y * N;
        data[o++] = to8(h[row + ((x + 1) & MASK)]! - h[row + ((x - 1) & MASK)]!);
        data[o++] = to8(h[((y + 1) & MASK) * N + x]! - h[((y - 1) & MASK) * N + x]!);
        data[o++] = to8(h[row + x]!);
        data[o++] = to8(cloud[row + x]! * 1.3);
      }
  }
  const t = new THREE.DataArrayTexture(data, N, N, names.length);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return (shared = t);
}

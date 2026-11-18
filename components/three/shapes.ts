// Procedural point clouds the ambient particle field morphs between while scrolling.
// Seeded RNG keeps the buffers identical between renders and avoids Math.random().
export function makeRng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

type Fn = (t: number, rnd: () => number, count: number) => [number, number, number];

const SHAPES: Fn[] = [
  // network globe
  (t, rnd, n) => {
    const phi = Math.acos(1 - 2 * t);
    const th = Math.PI * (1 + Math.sqrt(5)) * t * n;
    const r = 5.2 + (rnd() - 0.5) * 0.25;
    return [r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th)];
  },
  // torus knot
  (t, rnd) => {
    const u = t * Math.PI * 2 * 3;
    const r = 2.2 + Math.cos((3 * u) / 2);
    const j = 0.7;
    return [
      r * Math.cos(u) * 1.6 + (rnd() - 0.5) * j,
      r * Math.sin(u) * 1.6 + (rnd() - 0.5) * j,
      -Math.sin((3 * u) / 2) * 2.4 + (rnd() - 0.5) * j,
    ];
  },
  // double helix
  (t, rnd) => {
    const strand = rnd() < 0.5 ? 0 : Math.PI;
    const y = (t - 0.5) * 18;
    const a = y * 1.1 + strand;
    const r = 2.6 + (rnd() - 0.5) * 0.5;
    return [r * Math.cos(a), y, r * Math.sin(a)];
  },
  // cube lattice
  (_t, rnd) => {
    const n = 22;
    const s = 0.62;
    const g = () => (Math.floor(rnd() * n) - n / 2) * s;
    const face = Math.floor(rnd() * 3);
    const side = rnd() < 0.5 ? -1 : 1;
    const a = [g(), g(), g()];
    a[face] = side * (n / 2) * s;
    return [a[0] * 0.55 + (rnd() - 0.5) * 0.08, a[1] * 0.55 + (rnd() - 0.5) * 0.08, a[2] * 0.55 + (rnd() - 0.5) * 0.08];
  },
  // data sea
  (_t, rnd) => {
    const x = (rnd() - 0.5) * 26;
    const z = (rnd() - 0.5) * 18;
    return [x, Math.sin(x * 0.6) * Math.cos(z * 0.5) * 1.6 - 2.5, z];
  },
];

export const SHAPE_COUNT = SHAPES.length;

export function buildShapes(count: number, seed = 1337): Float32Array[] {
  const rnd = makeRng(seed);
  return SHAPES.map((fn) => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const p = fn(i / count, rnd, count);
      a[i * 3] = p[0];
      a[i * 3 + 1] = p[1];
      a[i * 3 + 2] = p[2];
    }
    return a;
  });
}

export function buildRandoms(count: number, seed = 99): Float32Array {
  const rnd = makeRng(seed);
  const a = new Float32Array(count * 3);
  for (let i = 0; i < a.length; i++) a[i] = rnd();
  return a;
}

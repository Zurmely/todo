const PI = Math.PI;

function ok(n: number): boolean {
  return Number.isFinite(n) && n > 0;
}

export const areas = {
  circulo: (r: number) => (ok(r) ? PI * r * r : null),
  quadrado: (l: number) => (ok(l) ? l * l : null),
  retangulo: (a: number, b: number) => (ok(a) && ok(b) ? a * b : null),
  triangulo: (b: number, h: number) => (ok(b) && ok(h) ? (b * h) / 2 : null),
  trapezio: (B: number, b: number, h: number) =>
    ok(B) && ok(b) && ok(h) ? ((B + b) * h) / 2 : null,
  paralelogramo: (b: number, h: number) => (ok(b) && ok(h) ? b * h : null),
  losango: (D: number, d: number) => (ok(D) && ok(d) ? (D * d) / 2 : null),
  elipse: (a: number, b: number) => (ok(a) && ok(b) ? PI * a * b : null),
  hexagono: (l: number) => (ok(l) ? ((3 * Math.sqrt(3)) / 2) * l * l : null),
  pentagono: (l: number) => (ok(l) ? (1.720477 * l * l) : null),
  poligonoRegular: (n: number, l: number) => {
    if (!Number.isInteger(n) || n < 3 || !ok(l)) return null;
    return (n * l * l) / (4 * Math.tan(PI / n));
  },
  coroaCircular: (R: number, r: number) =>
    ok(R) && ok(r) && R > r ? PI * (R * R - r * r) : null,
  setorCircular: (r: number, graus: number) =>
    ok(r) && Number.isFinite(graus) ? (PI * r * r * graus) / 360 : null,
} as const;

export type AreaKind = keyof typeof areas;
export function primeFactors(n: number): number[] | null {
  let value = Math.trunc(n);
  if (!Number.isFinite(value) || value < 2) return null;
  const factors: number[] = [];
  let d = 2;
  while (d * d <= value) {
    while (value % d === 0) {
      factors.push(d);
      value /= d;
    }
    d += d === 2 ? 1 : 2;
  }
  if (value > 1) factors.push(value);
  return factors;
}
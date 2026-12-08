export function gcdPair(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  if (x === 0) return y;
  if (y === 0) return x;
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export function gcdMany(values: number[]): number {
  const nums = values.map((v) => Math.trunc(v)).filter((v) => Number.isFinite(v));
  if (nums.length === 0) return 0;
  return nums.reduce((acc, n) => gcdPair(acc, n));
}

export function lcmPair(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs(Math.trunc(a) * Math.trunc(b)) / gcdPair(a, b);
}

export function lcmMany(values: number[]): number {
  const nums = values.map((v) => Math.trunc(v)).filter((v) => Number.isFinite(v));
  if (nums.length === 0) return 0;
  return nums.reduce((acc, n) => lcmPair(acc, n));
}
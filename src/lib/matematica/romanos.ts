const ROMAN_MAP: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export function toRoman(n: number): string | null {
  if (!Number.isInteger(n) || n < 1 || n > 3999) return null;
  let value = n;
  let out = "";
  for (const [num, sym] of ROMAN_MAP) {
    while (value >= num) {
      out += sym;
      value -= num;
    }
  }
  return out;
}

const VALUES: Record<string, number> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

export function fromRoman(input: string): number | null {
  const s = input.trim().toUpperCase();
  if (!s || !/^[IVXLCDM]+$/.test(s)) return null;
  let total = 0;
  let prev = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    const cur = VALUES[s[i]!];
    if (!cur) return null;
    if (cur < prev) total -= cur;
    else total += cur;
    prev = cur;
  }
  return toRoman(total) === s ? total : null;
}
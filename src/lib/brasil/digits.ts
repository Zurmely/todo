/** Shared digit helpers for Brazilian document checksums. No network. */

export function onlyDigits(input: string): string {
  return input.replace(/\D/g, "");
}

export function isRepeatedDigits(digits: string): boolean {
  return digits.length > 0 && /^(\d)\1+$/.test(digits);
}

export function randomDigits(length: number): string {
  if (length <= 0) return "";
  const buf = new Uint32Array(length);
  crypto.getRandomValues(buf);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += String(buf[i]! % 10);
  }
  return out;
}

export function weightedSum(digits: string, weights: readonly number[]): number {
  let sum = 0;
  const n = Math.min(digits.length, weights.length);
  for (let i = 0; i < n; i++) {
    sum += Number(digits[i]) * weights[i]!;
  }
  return sum;
}

export function insertMask(digits: string, pattern: string): string {
  let i = 0;
  let out = "";
  for (const ch of pattern) {
    if (ch === "#") {
      if (i >= digits.length) break;
      out += digits[i];
      i += 1;
    } else {
      out += ch;
    }
  }
  return out;
}

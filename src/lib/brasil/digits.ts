/** Shared digit helpers for Brazilian document algorithms. No DOM, no network. */

const DIGIT_RE = /\D/g;

export function onlyDigits(input: string): string {
  return input.replace(DIGIT_RE, "");
}

export function padDigits(value: string | number, length: number): string {
  return String(value).replace(DIGIT_RE, "").padStart(length, "0");
}

export function isRepeatedChar(value: string): boolean {
  return value.length > 0 && value.split("").every((ch) => ch === value[0]);
}

export function isRepeatedDigits(digits: string): boolean {
  return digits.length > 0 && /^(\d)\1+$/.test(digits);
}

export function randomInt(maxExclusive: number): number {
  if (maxExclusive <= 0) return 0;
  return Math.floor(Math.random() * maxExclusive);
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

export function randomChoice<T>(items: readonly T[]): T {
  return items[randomInt(items.length)]!;
}

export function weightedSum(digits: ArrayLike<number | string>, weights: readonly number[]): number {
  let sum = 0;
  const n = Math.min(digits.length, weights.length);
  for (let i = 0; i < n; i++) {
    sum += Number(digits[i]) * weights[i]!;
  }
  return sum;
}

/** Modulo 11 from the right, cycling weights 2..maxWeight. */
export function mod11FromRight(
  digits: string,
  maxWeight: number,
): { remainder: number; digit: number } {
  let sum = 0;
  let weight = 2;
  for (let i = digits.length - 1; i >= 0; i--) {
    sum += Number(digits[i]) * weight;
    weight = weight === maxWeight ? 2 : weight + 1;
  }
  const remainder = sum % 11;
  const digit = remainder < 2 ? 0 : 11 - remainder;
  return { remainder, digit };
}

export function stripNonAlnum(input: string): string {
  return input.replace(/[^0-9A-Za-z]/g, "");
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

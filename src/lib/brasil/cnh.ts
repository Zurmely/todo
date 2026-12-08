import { isRepeatedDigits, onlyDigits, randomDigits } from "./digits";

export type GenerateCnhOptions = {
  masked?: boolean;
};

function cnhCheckDigits(base9: string): string {
  let sum1 = 0;
  for (let i = 0, w = 9; i < 9; i++, w--) {
    sum1 += Number(base9[i]) * w;
  }
  let dsc = 0;
  let dv1 = sum1 % 11;
  if (dv1 >= 10) {
    dv1 = 0;
    dsc = 2;
  }

  let sum2 = 0;
  for (let i = 0, w = 1; i < 9; i++, w++) {
    sum2 += Number(base9[i]) * w;
  }
  let dv2 = sum2 % 11;
  if (dv2 >= 10) {
    dv2 = 0;
  } else {
    dv2 -= dsc;
  }
  if (dv2 < 0) dv2 += 11;
  if (dv2 >= 10) dv2 = 0;

  return String(dv1) + String(dv2);
}

export function formatCnh(input: string): string {
  return onlyDigits(input).slice(0, 11);
}

export function generateCnh(options: GenerateCnhOptions = {}): string {
  const { masked = false } = options;
  let base = "";
  do {
    base = randomDigits(9);
  } while (isRepeatedDigits(base));
  const raw = base + cnhCheckDigits(base);
  return masked ? formatCnh(raw) : raw;
}

export function isValidCnh(input: string): boolean {
  const digits = onlyDigits(input);
  if (digits.length !== 11) return false;
  if (isRepeatedDigits(digits)) return false;
  const base = digits.slice(0, 9);
  return digits === base + cnhCheckDigits(base);
}

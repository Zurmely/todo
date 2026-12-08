/** Digit and modulo helpers for Brazilian fiscal strings. Not CPF/CNPJ checksums. */

export function onlyDigits(input: string): string {
  return input.replace(/\D/g, "");
}

export function stripAccents(input: string): string {
  return input.normalize("NFD").replace(/\p{M}/gu, "");
}

/**
 * Febraban módulo 10 (boleto fields): multipliers 2,1 from the right;
 * if product > 9, sum its digits. DV is 10 - (sum % 10), or 0 when remainder is 0.
 */
export function mod10(digits: string): number {
  let sum = 0;
  let multiplier = 2;
  for (let i = digits.length - 1; i >= 0; i--) {
    let prod = Number(digits[i]) * multiplier;
    if (prod > 9) prod = Math.floor(prod / 10) + (prod % 10);
    sum += prod;
    multiplier = multiplier === 2 ? 1 : 2;
  }
  const rest = sum % 10;
  return rest === 0 ? 0 : 10 - rest;
}

/**
 * Weighted módulo 11. Weights 2–9 cycling from the right.
 * `mapRemainder` turns the raw remainder into a check digit.
 */
export function mod11(
  digits: string,
  mapRemainder: (remainder: number) => number,
): number {
  let sum = 0;
  let weight = 2;
  for (let i = digits.length - 1; i >= 0; i--) {
    sum += Number(digits[i]) * weight;
    weight = weight === 9 ? 2 : weight + 1;
  }
  return mapRemainder(sum % 11);
}

/** Bank boleto barcode DV (Febraban): 11-R, but 0/10/11 → 1. */
export function mod11BoletoBancario(digits: string): number {
  return mod11(digits, (r) => {
    const dv = 11 - r;
    if (dv === 0 || dv === 10 || dv === 11) return 1;
    return dv;
  });
}

/** Concessionária / arrecadação módulo 11: 0 or 1 remainder → 0. */
export function mod11Arrecadacao(digits: string): number {
  return mod11(digits, (r) => {
    if (r === 0 || r === 1) return 0;
    return 11 - r;
  });
}

/** NF-e access key DV: remainder 0 or 1 → 0, else 11 - remainder. */
export function mod11Nfe(digits: string): number {
  return mod11(digits, (r) => (r === 0 || r === 1 ? 0 : 11 - r));
}

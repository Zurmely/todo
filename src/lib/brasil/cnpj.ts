import { isRepeatedChar, randomChoice, randomDigits, randomInt, stripNonAlnum } from "./digits";

/**
 * CNPJ numérico clássico e alfanumérico (IN RFB 2.229/2024).
 * DV: ASCII(char) − 48, pesos 5..2 / 6..2, módulo 11 (resto 0 ou 1 → 0).
 * O algoritmo novo é retrocompatível com CNPJs só-numéricos.
 */

const BASE_LENGTH = 12;
const FULL_LENGTH = 14;
const WEIGHTS_DV1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] as const;
const WEIGHTS_DV2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] as const;
const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const ALNUM = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export type GenerateCnpjOptions = {
  masked?: boolean;
  /** When true, the 12-char root+order may include A–Z (IN RFB 2.229/2024). */
  alphanumeric?: boolean;
};

export function stripCnpj(input: string): string {
  return stripNonAlnum(input).toUpperCase();
}

export function cnpjCharValue(char: string): number {
  const code = char.toUpperCase().charCodeAt(0);
  return code - 48;
}

function checkDigit(body: string, weights: readonly number[]): string {
  let sum = 0;
  for (let i = 0; i < weights.length; i++) {
    sum += cnpjCharValue(body[i]!) * weights[i]!;
  }
  const remainder = sum % 11;
  return String(remainder < 2 ? 0 : 11 - remainder);
}

export function computeCnpjCheckDigits(base12: string): string {
  const body = stripCnpj(base12);
  if (body.length !== BASE_LENGTH) {
    throw new Error("CNPJ base deve ter 12 caracteres");
  }
  const d1 = checkDigit(body, WEIGHTS_DV1);
  const d2 = checkDigit(body + d1, WEIGHTS_DV2);
  return d1 + d2;
}

export function formatCnpj(input: string): string {
  const value = stripCnpj(input).slice(0, FULL_LENGTH);
  if (value.length !== FULL_LENGTH) return value;
  return `${value.slice(0, 2)}.${value.slice(2, 5)}.${value.slice(5, 8)}/${value.slice(8, 12)}-${value.slice(12, 14)}`;
}

function randomAlnumChar(allowLetter: boolean): string {
  if (!allowLetter) return String(randomInt(10));
  return randomChoice(ALNUM.split(""));
}

function randomBase(alphanumeric: boolean): string {
  if (!alphanumeric) {
    let base = randomDigits(BASE_LENGTH);
    while (isRepeatedChar(base)) base = randomDigits(BASE_LENGTH);
    return base;
  }
  let base = "";
  let hasLetter = false;
  for (let i = 0; i < BASE_LENGTH; i++) {
    const ch = randomAlnumChar(true);
    if (ALPHA.includes(ch)) hasLetter = true;
    base += ch;
  }
  if (!hasLetter) {
    const idx = randomInt(BASE_LENGTH);
    base = base.slice(0, idx) + randomChoice(ALPHA.split("")) + base.slice(idx + 1);
  }
  if (isRepeatedChar(base)) return randomBase(true);
  return base;
}

export function generateCnpj(options: GenerateCnpjOptions = {}): string {
  const base = randomBase(Boolean(options.alphanumeric));
  const dvs = computeCnpjCheckDigits(base);
  const raw = base + dvs;
  return options.masked ? formatCnpj(raw) : raw;
}

function isValidCharset(value: string): boolean {
  if (value.length !== FULL_LENGTH) return false;
  const body = value.slice(0, BASE_LENGTH);
  const dvs = value.slice(BASE_LENGTH);
  if (!/^[0-9A-Z]+$/.test(body)) return false;
  if (!/^[0-9]{2}$/.test(dvs)) return false;
  return true;
}

export function isValidCnpj(input: string): boolean {
  if (!input?.trim()) return false;
  const value = stripCnpj(input);
  if (!isValidCharset(value)) return false;
  const body = value.slice(0, BASE_LENGTH);
  const numeric = /^[0-9]+$/.test(value);
  if (numeric && isRepeatedChar(body)) return false;
  if (isRepeatedChar(body)) return false;
  return computeCnpjCheckDigits(body) === value.slice(BASE_LENGTH);
}

/** True when the identifier uses at least one letter in the 12-char body. */
export function isAlphanumericCnpj(input: string): boolean {
  const value = stripCnpj(input);
  return /[A-Z]/.test(value.slice(0, BASE_LENGTH));
}

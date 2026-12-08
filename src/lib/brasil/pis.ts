import {
  insertMask,
  isRepeatedDigits,
  onlyDigits,
  randomDigits,
  weightedSum,
} from "./digits";

export type GeneratePisOptions = {
  masked?: boolean;
};

const PIS_WEIGHTS = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2] as const;
const PIS_MASK = "###.#####.##-#";

function pisDigit(body10: string): string {
  const sum = weightedSum(body10, PIS_WEIGHTS);
  const rest = sum % 11;
  const dv = 11 - rest;
  return dv === 10 || dv === 11 ? "0" : String(dv);
}

export function formatPis(input: string): string {
  return insertMask(onlyDigits(input).slice(0, 11), PIS_MASK);
}

export function generatePis(options: GeneratePisOptions = {}): string {
  const { masked = false } = options;
  let body = "";
  do {
    body = randomDigits(10);
  } while (isRepeatedDigits(body));
  const raw = body + pisDigit(body);
  return masked ? formatPis(raw) : raw;
}

export function isValidPis(input: string): boolean {
  const digits = onlyDigits(input);
  if (digits.length !== 11) return false;
  if (isRepeatedDigits(digits)) return false;
  const body = digits.slice(0, 10);
  return digits[10] === pisDigit(body);
}

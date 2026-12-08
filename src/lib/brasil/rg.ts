import {
  insertMask,
  isRepeatedDigits,
  onlyDigits,
  randomDigits,
} from "./digits";

export type GenerateRgOptions = {
  masked?: boolean;
};

/**
 * São Paulo-style RG: 8 digits + DV (0–9 or X).
 * Weights 2..9 left-to-right; DV = 11 − (sum % 11), with 10 → X and 11 → 0.
 */
function rgCheckChar(body8: string): string {
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    sum += Number(body8[i]) * (i + 2);
  }
  const dv = 11 - (sum % 11);
  if (dv === 10) return "X";
  if (dv === 11) return "0";
  return String(dv);
}

function normalizeRg(input: string): string {
  return input.toUpperCase().replace(/[^\dX]/g, "");
}

export function formatRg(input: string): string {
  const normalized = normalizeRg(input).slice(0, 9);
  if (normalized.length === 0) return "";
  const body = normalized.slice(0, 8);
  const dv = normalized.slice(8, 9);
  const grouped = insertMask(body, "##.###.###");
  return dv ? `${grouped}-${dv}` : grouped;
}

export function generateRg(options: GenerateRgOptions = {}): string {
  const { masked = false } = options;
  let body = "";
  do {
    body = randomDigits(8);
  } while (isRepeatedDigits(body));
  const raw = body + rgCheckChar(body);
  return masked ? formatRg(raw) : raw;
}

export function isValidRg(input: string): boolean {
  const normalized = normalizeRg(input);
  if (normalized.length !== 9) return false;
  const body = normalized.slice(0, 8);
  if (!/^\d{8}$/.test(body)) return false;
  if (isRepeatedDigits(body)) return false;
  return normalized[8] === rgCheckChar(body);
}

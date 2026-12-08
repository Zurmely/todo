import {
  insertMask,
  isRepeatedDigits,
  onlyDigits,
  randomDigits,
} from "./digits";

export type GenerateCpfOptions = {
  masked?: boolean;
  /** 9th digit: fiscal region 0–9. */
  region?: number;
};

const CPF_MASK = "###.###.###-##";

function cpfDigit(body: string): string {
  let sum = 0;
  const start = body.length + 1;
  for (let i = 0; i < body.length; i++) {
    sum += Number(body[i]) * (start - i);
  }
  const rest = sum % 11;
  return rest < 2 ? "0" : String(11 - rest);
}

function clampRegion(region: number): number {
  if (!Number.isInteger(region) || region < 0 || region > 9) {
    throw new RangeError("CPF region must be an integer 0–9");
  }
  return region;
}

export function formatCpf(input: string): string {
  return insertMask(onlyDigits(input).slice(0, 11), CPF_MASK);
}

export function generateCpf(options: GenerateCpfOptions = {}): string {
  const { masked = false, region } = options;
  const ninth =
    region === undefined ? undefined : String(clampRegion(region));

  let base = "";
  do {
    const first8 = randomDigits(8);
    base = first8 + (ninth ?? randomDigits(1));
  } while (isRepeatedDigits(base));

  const d1 = cpfDigit(base);
  const d2 = cpfDigit(base + d1);
  const raw = base + d1 + d2;
  return masked ? formatCpf(raw) : raw;
}

export function isValidCpf(input: string): boolean {
  const digits = onlyDigits(input);
  if (digits.length !== 11) return false;
  if (isRepeatedDigits(digits)) return false;
  const base = digits.slice(0, 9);
  const d1 = cpfDigit(base);
  const d2 = cpfDigit(base + d1);
  return digits === base + d1 + d2;
}

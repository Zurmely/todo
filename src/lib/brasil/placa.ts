import { pick, randomInt, type Rng } from "./random";

/**
 * Aviso padrão para geradores/validadores de placa: dados fictícios para teste.
 */
export const AVISO_DADOS_FICTICIOS =
  "Números e dados gerados são aleatórios e válidos apenas para testes de software. Não são registros veiculares reais.";

export const UFS = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
] as const;

export type Uf = (typeof UFS)[number];

export type PlacaFormat = "antiga" | "mercosul";

export type ParsedPlaca = {
  format: PlacaFormat;
  normalized: string;
  formatted: string;
  /** UF da 1ª série DENATRAN das três letras, se conhecida. */
  uf: Uf | null;
  /** True se a Mercosul veio da conversão Contran (5ª posição A–J). */
  convertivel: boolean;
};

export type GeneratePlacaOptions = {
  format?: PlacaFormat;
  uf?: Uf;
  masked?: boolean;
  /**
   * Só para Mercosul: se true, a 5ª posição usa K–Z (placa nativa, sem
   * equivalente antigo). O padrão gera a faixa convertida A–J.
   */
  nativa?: boolean;
  rng?: Rng;
};

/** Anexo II da Resolução CONTRAN 969/2022: 2º dígito da placa antiga → letra. */
export const MERCOSUL_DIGIT_TO_LETTER = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
] as const;

export const MERCOSUL_LETTER_TO_DIGIT: Readonly<Record<string, string>> = {
  A: "0",
  B: "1",
  C: "2",
  D: "3",
  E: "4",
  F: "5",
  G: "6",
  H: "7",
  I: "8",
  J: "9",
};

/**
 * Primeira série de três letras por UF (DENATRAN, sistema 1990).
 * Suficiente para gerar placas mock com UF consistente.
 */
const UF_FIRST_RANGE: Record<Uf, { start: string; end: string }> = {
  PR: { start: "AAA", end: "BEZ" },
  SP: { start: "BFA", end: "GKI" },
  MG: { start: "GKJ", end: "HOK" },
  MA: { start: "HOL", end: "HQE" },
  MS: { start: "HQF", end: "HTW" },
  CE: { start: "HTX", end: "HZA" },
  SE: { start: "HZB", end: "IAP" },
  RS: { start: "IAQ", end: "JDO" },
  DF: { start: "JDP", end: "JKR" },
  BA: { start: "JKS", end: "JSZ" },
  PA: { start: "JTA", end: "JWE" },
  AM: { start: "JWF", end: "JXY" },
  MT: { start: "JXZ", end: "KAU" },
  GO: { start: "KAV", end: "KFC" },
  PE: { start: "KFD", end: "KME" },
  RJ: { start: "KMF", end: "LVE" },
  PI: { start: "LVF", end: "LWQ" },
  SC: { start: "LWR", end: "MMM" },
  PB: { start: "MMN", end: "MOW" },
  ES: { start: "MOX", end: "MTZ" },
  AL: { start: "MUA", end: "MVK" },
  TO: { start: "MVL", end: "MXG" },
  RN: { start: "MXH", end: "MZM" },
  AC: { start: "MZN", end: "NAG" },
  RR: { start: "NAH", end: "NBA" },
  RO: { start: "NBB", end: "NEH" },
  AP: { start: "NEI", end: "NFB" },
};

const ANTIGA_RE = /^[A-Z]{3}\d{4}$/;
const MERCOSUL_RE = /^[A-Z]{3}\d[A-Z]\d{2}$/;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function lettersToIndex(letters: string): number {
  const a = letters.charCodeAt(0) - 65;
  const b = letters.charCodeAt(1) - 65;
  const c = letters.charCodeAt(2) - 65;
  return a * 26 * 26 + b * 26 + c;
}

function indexToLetters(index: number): string {
  const a = Math.floor(index / (26 * 26));
  const rest = index % (26 * 26);
  const b = Math.floor(rest / 26);
  const c = rest % 26;
  return String.fromCharCode(65 + a, 65 + b, 65 + c);
}

function isUf(value: string): value is Uf {
  return (UFS as readonly string[]).includes(value);
}

/** Remove hífen/espaços e deixa só A–Z e dígitos em maiúsculas. */
export function normalizePlaca(input: string): string {
  return input
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

export function detectPlacaFormat(input: string): PlacaFormat | null {
  const normalized = normalizePlaca(input);
  if (ANTIGA_RE.test(normalized)) return "antiga";
  if (MERCOSUL_RE.test(normalized)) return "mercosul";
  return null;
}

export function formatPlaca(input: string, masked = true): string {
  const parsed = parsePlaca(input);
  if (!parsed) return "";
  if (!masked) return parsed.normalized;
  if (parsed.format === "antiga") {
    return `${parsed.normalized.slice(0, 3)}-${parsed.normalized.slice(3)}`;
  }
  return parsed.normalized;
}

export function ufFromPlaca(input: string): Uf | null {
  const normalized = normalizePlaca(input);
  if (normalized.length < 3) return null;
  const prefix = normalized.slice(0, 3);
  if (!/^[A-Z]{3}$/.test(prefix)) return null;
  const index = lettersToIndex(prefix);
  for (const uf of UFS) {
    const range = UF_FIRST_RANGE[uf];
    if (index >= lettersToIndex(range.start) && index <= lettersToIndex(range.end)) {
      return uf;
    }
  }
  return null;
}

export function parsePlaca(input: string): ParsedPlaca | null {
  const format = detectPlacaFormat(input);
  if (!format) return null;
  const normalized = normalizePlaca(input);
  const convertivel =
    format === "antiga" || (format === "mercosul" && normalized[4]! in MERCOSUL_LETTER_TO_DIGIT);
  return {
    format,
    normalized,
    formatted: format === "antiga" ? `${normalized.slice(0, 3)}-${normalized.slice(3)}` : normalized,
    uf: ufFromPlaca(normalized),
    convertivel,
  };
}

export function isValidPlaca(input: string, format?: PlacaFormat): boolean {
  if (typeof input !== "string" || input.trim() === "") return false;
  const parsed = parsePlaca(input);
  if (!parsed) return false;
  if (format && parsed.format !== format) return false;
  return true;
}

/**
 * Converte antiga ↔ Mercosul pela tabela Contran (5ª posição).
 * Mercosul nativa (letra K–Z na 5ª posição) não tem equivalente antigo.
 */
export function convertPlaca(input: string, to: PlacaFormat): string | null {
  const parsed = parsePlaca(input);
  if (!parsed) return null;

  if (to === parsed.format) {
    return parsed.formatted;
  }

  if (to === "mercosul") {
    const antiga = parsed.normalized;
    const letter = MERCOSUL_DIGIT_TO_LETTER[Number(antiga[4])];
    return `${antiga.slice(0, 4)}${letter}${antiga.slice(5)}`;
  }

  if (!parsed.convertivel) return null;
  const mercosul = parsed.normalized;
  const digit = MERCOSUL_LETTER_TO_DIGIT[mercosul[4]!];
  if (!digit) return null;
  const antiga = `${mercosul.slice(0, 4)}${digit}${mercosul.slice(5)}`;
  return `${antiga.slice(0, 3)}-${antiga.slice(3)}`;
}

function randomLettersForUf(uf: Uf, rng: Rng): string {
  const range = UF_FIRST_RANGE[uf];
  const start = lettersToIndex(range.start);
  const end = lettersToIndex(range.end);
  return indexToLetters(start + randomInt(end - start + 1, rng));
}

function randomFourDigits(rng: Rng): string {
  return String(randomInt(10000, rng)).padStart(4, "0");
}

/**
 * Gera placa fictícia antiga (ABC-1234) ou Mercosul (ABC1C34).
 * Sem consulta a DETRAN/SENATRAN.
 */
export function generatePlaca(options: GeneratePlacaOptions = {}): string {
  const format = options.format ?? "mercosul";
  const rng = options.rng ?? Math.random;
  const uf = options.uf ?? pick(UFS, rng);
  if (!isUf(uf)) {
    throw new Error(`UF inválida: ${String(uf)}`);
  }

  const letters = randomLettersForUf(uf, rng);
  const digits = randomFourDigits(rng);
  const antiga = `${letters}${digits}`;

  if (format === "antiga") {
    return options.masked === false ? antiga : `${letters}-${digits}`;
  }

  if (options.nativa) {
    const nativeLetter = LETTERS[10 + randomInt(16, rng)]!;
    const mercosul = `${letters}${digits[0]}${nativeLetter}${digits.slice(2)}`;
    return mercosul;
  }

  return convertPlaca(antiga, "mercosul")!;
}

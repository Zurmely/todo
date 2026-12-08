import {
  insertMask,
  isRepeatedDigits,
  onlyDigits,
  randomDigits,
} from "./digits";

export type TituloUf =
  | "SP"
  | "MG"
  | "RJ"
  | "RS"
  | "BA"
  | "PR"
  | "CE"
  | "PE"
  | "SC"
  | "GO"
  | "MA"
  | "PB"
  | "PA"
  | "ES"
  | "PI"
  | "RN"
  | "AL"
  | "MT"
  | "MS"
  | "DF"
  | "SE"
  | "AM"
  | "RO"
  | "AC"
  | "AP"
  | "RR"
  | "TO"
  | "ZZ";

export type GenerateTituloOptions = {
  masked?: boolean;
  uf?: TituloUf;
};

/** TSE UF codes used in digits 9–10 of the título. */
export const TITULO_UF_CODES: Record<TituloUf, string> = {
  SP: "01",
  MG: "02",
  RJ: "03",
  RS: "04",
  BA: "05",
  PR: "06",
  CE: "07",
  PE: "08",
  SC: "09",
  GO: "10",
  MA: "11",
  PB: "12",
  PA: "13",
  ES: "14",
  PI: "15",
  RN: "16",
  AL: "17",
  MT: "18",
  MS: "19",
  DF: "20",
  SE: "21",
  AM: "22",
  RO: "23",
  AC: "24",
  AP: "25",
  RR: "26",
  TO: "27",
  ZZ: "28",
};

const CODE_TO_UF = Object.fromEntries(
  Object.entries(TITULO_UF_CODES).map(([uf, code]) => [code, uf]),
) as Record<string, TituloUf>;

function isSpOrMg(ufCode: string): boolean {
  return ufCode === "01" || ufCode === "02";
}

function tituloDigit(sum: number, ufCode: string): number {
  let dv = sum % 11;
  if (dv === 10) dv = 0;
  if (dv === 0 && isSpOrMg(ufCode)) dv = 1;
  return dv;
}

function tituloCheckDigits(body8: string, ufCode: string): string {
  let s1 = 0;
  for (let i = 0; i < 8; i++) {
    s1 += Number(body8[i]) * (i + 2);
  }
  const d1 = tituloDigit(s1, ufCode);
  const s2 = Number(ufCode[0]) * 7 + Number(ufCode[1]) * 8 + d1 * 9;
  const d2 = tituloDigit(s2, ufCode);
  return String(d1) + String(d2);
}

function randomUfCode(): string {
  const codes = Object.values(TITULO_UF_CODES);
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return codes[buf[0]! % codes.length]!;
}

export function formatTitulo(input: string): string {
  return insertMask(onlyDigits(input).slice(0, 12), "#### #### ####");
}

export function generateTitulo(options: GenerateTituloOptions = {}): string {
  const { masked = false, uf } = options;
  const ufCode = uf ? TITULO_UF_CODES[uf] : randomUfCode();
  let body = "";
  do {
    body = randomDigits(8);
  } while (isRepeatedDigits(body) || body === "00000000");
  const raw = body + ufCode + tituloCheckDigits(body, ufCode);
  return masked ? formatTitulo(raw) : raw;
}

export function isValidTitulo(input: string): boolean {
  const digits = onlyDigits(input);
  if (digits.length !== 12) return false;
  const body = digits.slice(0, 8);
  const ufCode = digits.slice(8, 10);
  if (!CODE_TO_UF[ufCode]) return false;
  if (isRepeatedDigits(body) || body === "00000000") return false;
  return digits.slice(10) === tituloCheckDigits(body, ufCode);
}

export function tituloUf(input: string): TituloUf | undefined {
  const digits = onlyDigits(input);
  if (digits.length !== 12) return undefined;
  return CODE_TO_UF[digits.slice(8, 10)];
}

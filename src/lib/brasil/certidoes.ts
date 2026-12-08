import { insertMask, onlyDigits, randomDigits } from "./digits";

export type CertidaoTipo = "nascimento" | "casamento" | "obito";

export type GenerateCertidaoOptions = {
  masked?: boolean;
  tipo?: CertidaoTipo;
  /** Four-digit year of the registry entry. */
  year?: number;
};

const TIPO_DIGIT: Record<CertidaoTipo, string> = {
  nascimento: "1",
  casamento: "2",
  obito: "3",
};

const DIGIT_TIPO: Record<string, CertidaoTipo> = {
  "1": "nascimento",
  "2": "casamento",
  "3": "obito",
};

const CERTIDAO_MASK = "###### ## ## #### # ##### ### ####### ##";

function mod97(digits: string): number {
  let rem = 0;
  for (const ch of digits) {
    rem = (rem * 10 + (ch.charCodeAt(0) - 48)) % 97;
  }
  return rem;
}

/** ISO 7064 MOD 97-10 check digits so the 32-digit number ≡ 1 (mod 97). */
function certidaoCheckDigits(body30: string): string {
  const rem = mod97(body30 + "00");
  return String(98 - rem).padStart(2, "0");
}

function padYear(year: number): string {
  if (!Number.isInteger(year) || year < 1000 || year > 9999) {
    throw new RangeError("Certidão year must be a 4-digit integer");
  }
  return String(year);
}

function randomYear(): string {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return String(1990 + (buf[0]! % 37));
}

function randomTipo(): CertidaoTipo {
  const tipos: CertidaoTipo[] = ["nascimento", "casamento", "obito"];
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return tipos[buf[0]! % tipos.length]!;
}

export function formatCertidao(input: string): string {
  return insertMask(onlyDigits(input).slice(0, 32), CERTIDAO_MASK);
}

export function generateCertidao(
  options: GenerateCertidaoOptions = {},
): string {
  const { masked = false, tipo = randomTipo(), year } = options;
  const cartorio = randomDigits(6);
  const acervo = "01";
  const servico = "55";
  const ano = year === undefined ? randomYear() : padYear(year);
  const tipoDigit = TIPO_DIGIT[tipo];
  const livro = randomDigits(5);
  const folha = randomDigits(3);
  const termo = randomDigits(7);
  const body = cartorio + acervo + servico + ano + tipoDigit + livro + folha + termo;
  const raw = body + certidaoCheckDigits(body);
  return masked ? formatCertidao(raw) : raw;
}

export function isValidCertidao(input: string): boolean {
  const digits = onlyDigits(input);
  if (digits.length !== 32) return false;
  const tipo = digits[14];
  if (!tipo || !DIGIT_TIPO[tipo]) return false;
  return mod97(digits) === 1;
}

export function certidaoTipo(input: string): CertidaoTipo | undefined {
  const digits = onlyDigits(input);
  if (digits.length !== 32) return undefined;
  return DIGIT_TIPO[digits[14]!];
}

import { getBanco } from "./bancos";
import { onlyDigits, padDigits, randomDigits, randomInt } from "./digits";

/**
 * Generate/validate agency+account check digits for common Brazilian banks.
 * Rules from public bank file layouts (CNAB) — no bank APIs.
 */

export const BANCOS_COM_DV = ["001", "033", "041", "104", "237", "341", "399", "745"] as const;
export type BancoComDv = (typeof BANCOS_COM_DV)[number];

export type ContaBancaria = {
  banco: string;
  bancoNome: string;
  agencia: string;
  agenciaDv: string | null;
  conta: string;
  contaDv: string;
};

export type ValidateContaInput = {
  banco: string;
  agencia: string;
  conta: string;
  digito: string;
  agenciaDv?: string | null;
};

function normalizeDigit(value: string): string {
  return value.trim().toUpperCase().replace(/[^0-9PX]/g, "");
}

function sumFromRight(digits: string, maxWeight: number): number {
  let sum = 0;
  let weight = 2;
  for (let i = digits.length - 1; i >= 0; i--) {
    sum += Number(digits[i]) * weight;
    weight = weight === maxWeight ? 2 : weight + 1;
  }
  return sum;
}

function mod11Digit(
  digits: string,
  maxWeight: number,
  ten: string,
  eleven = "0",
): string {
  const remainder = sumFromRight(digits, maxWeight) % 11;
  if (remainder === 0) return eleven;
  const digit = 11 - remainder;
  if (digit === 10) return ten;
  if (digit === 11) return eleven;
  return String(digit);
}

function itauDac(agencia4: string, conta5: string): string {
  const digits = agencia4 + conta5;
  let sum = 0;
  let weight = 2;
  for (let i = digits.length - 1; i >= 0; i--) {
    let prod = Number(digits[i]) * weight;
    if (prod > 9) prod = Math.floor(prod / 10) + (prod % 10);
    sum += prod;
    weight = weight === 2 ? 1 : 2;
  }
  return String((10 - (sum % 10)) % 10);
}

function santanderDv(agencia4: string, conta8: string): string {
  const body = agencia4 + "00" + conta8;
  const weights = [9, 7, 3, 1, 0, 0, 9, 7, 1, 3, 1, 9, 7, 3];
  let sum = 0;
  for (let i = 0; i < body.length; i++) {
    const prod = Number(body[i]) * weights[i]!;
    sum += prod % 10;
  }
  return String((10 - (sum % 10)) % 10);
}

function caixaDv(agencia4: string, conta: string): string {
  const body = agencia4 + conta;
  const remainder = sumFromRight(body, 9) % 11;
  const digit = 11 - remainder;
  return digit > 9 ? "0" : String(digit);
}

function bradescoAgencyDv(agencia4: string): string {
  return mod11Digit(agencia4, 5, "P");
}

function banrisulDv(conta9: string): string {
  const weights = [3, 2, 4, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(conta9[i]) * weights[i]!;
  const remainder = sum % 11;
  if (remainder === 0) return "0";
  if (remainder === 1) return "6";
  return String(11 - remainder);
}

function hsbcDv(agencia4: string, conta6: string): string {
  const body = agencia4 + conta6;
  const weights = [8, 9, 2, 3, 4, 5, 6, 7, 8, 9];
  let sum = 0;
  for (let i = 0; i < body.length; i++) sum += Number(body[i]) * weights[i]!;
  const remainder = sum % 11;
  if (remainder === 10) return "0";
  return String(remainder === 0 ? 0 : 11 - remainder);
}

function citibankDv(conta10: string): string {
  const weights = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 10; i++) sum += Number(conta10[i]) * weights[i]!;
  const remainder = sum % 11;
  return remainder < 2 ? "0" : String(11 - remainder);
}

function padAgency(agencia: string, length = 4): string {
  return padDigits(agencia, length);
}

export function computeContaDv(banco: string, agencia: string, conta: string): string | null {
  const code = padDigits(banco, 3);
  const ag = onlyDigits(agencia);
  const cc = onlyDigits(conta);
  switch (code) {
    case "001":
      return mod11Digit(cc, 9, "X");
    case "033":
      return santanderDv(padAgency(ag), padDigits(cc, 8));
    case "041":
      return banrisulDv(padDigits(cc, 9));
    case "104":
      return caixaDv(padAgency(ag), cc.length <= 11 ? padDigits(cc, 11) : padDigits(cc, 12));
    case "237":
      return mod11Digit(padDigits(cc, 7), 7, "P");
    case "341":
      return itauDac(padAgency(ag), padDigits(cc, 5));
    case "399":
      return hsbcDv(padAgency(ag), padDigits(cc, 6));
    case "745":
      return citibankDv(padDigits(cc, 10));
    default:
      return null;
  }
}

export function computeAgenciaDv(banco: string, agencia: string): string | null {
  const code = padDigits(banco, 3);
  const ag = padAgency(agencia);
  if (code === "001") return mod11Digit(ag, 9, "X");
  if (code === "237") return bradescoAgencyDv(ag);
  return null;
}

function digitsMatch(expected: string, informed: string, banco: string): boolean {
  const got = normalizeDigit(informed);
  if (got === expected) return true;
  if (banco === "237" && expected === "P" && got === "0") return true;
  if (banco === "001" && expected === "X" && got === "0") return true;
  return false;
}

export function isValidContaBancaria(input: ValidateContaInput): boolean {
  const banco = padDigits(input.banco, 3);
  if (!getBanco(banco) && !BANCOS_COM_DV.includes(banco as BancoComDv)) return false;
  const agencia = onlyDigits(input.agencia);
  const conta = onlyDigits(input.conta);
  const digito = normalizeDigit(input.digito);
  if (!agencia || !conta || !digito) return false;

  const expected = computeContaDv(banco, agencia, conta);
  if (!expected) {
    return /^\d{1,5}$/.test(agencia) && /^\d{1,13}$/.test(conta) && /^\d$/.test(digito);
  }

  if (!digitsMatch(expected, digito, banco)) return false;

  if (input.agenciaDv != null && input.agenciaDv !== "") {
    const agDv = computeAgenciaDv(banco, agencia);
    if (agDv && !digitsMatch(agDv, input.agenciaDv, banco)) return false;
  }
  return true;
}

export function generateContaBancaria(banco: string): ContaBancaria {
  const code = padDigits(banco, 3);
  const info = getBanco(code);
  if (!info && !BANCOS_COM_DV.includes(code as BancoComDv)) {
    throw new Error(`Banco não suportado: ${banco}`);
  }

  const agencia = padDigits(String(1000 + randomInt(9000)), 4);
  let conta: string;
  switch (code) {
    case "001":
      conta = randomDigits(8);
      break;
    case "033":
      conta = randomDigits(8);
      break;
    case "041":
      conta = "35" + randomDigits(7);
      break;
    case "104":
      conta = "001" + randomDigits(8);
      break;
    case "237":
      conta = randomDigits(7);
      break;
    case "341":
      conta = randomDigits(5);
      break;
    case "399":
      conta = randomDigits(6);
      break;
    case "745":
      conta = randomDigits(10);
      break;
    default:
      conta = randomDigits(8);
  }

  const contaDv = computeContaDv(code, agencia, conta) ?? String(randomInt(10));
  const agenciaDv = computeAgenciaDv(code, agencia);

  return {
    banco: code,
    bancoNome: info?.nome ?? code,
    agencia,
    agenciaDv,
    conta,
    contaDv,
  };
}

export function formatContaBancaria(conta: ContaBancaria): string {
  const ag = conta.agenciaDv ? `${conta.agencia}-${conta.agenciaDv}` : conta.agencia;
  return `${ag} / ${conta.conta}-${conta.contaDv}`;
}

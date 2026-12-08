import { randomDigits, type Rng } from "./random";

/**
 * Aviso padrão para geradores/validadores de RENAVAM: dados fictícios para teste.
 */
export const AVISO_DADOS_FICTICIOS =
  "Números e dados gerados são aleatórios e válidos apenas para testes de software. Não são registros veiculares reais.";

/** Pesos DENATRAN sobre os 10 dígitos-base (esquerda → direita). */
export const RENAVAM_WEIGHTS = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2] as const;

export type GenerateRenavamOptions = {
  masked?: boolean;
  rng?: Rng;
};

function onlyDigits(input: string): string {
  return input.replace(/\D/g, "");
}

function isAllSameDigit(digits: string): boolean {
  return digits.length > 0 && /^(\d)\1+$/.test(digits);
}

/**
 * Dígito verificador módulo 11: soma ponderada × 10 mod 11; resto 10 vira 0.
 */
export function renavamCheckDigit(base10: string): string {
  const digits = onlyDigits(base10);
  if (digits.length !== 10) {
    throw new Error("a base do RENAVAM deve ter 11 dígitos menos o DV (10 dígitos)");
  }
  let sum = 0;
  for (let i = 0; i < 10; i += 1) {
    sum += Number(digits[i]) * RENAVAM_WEIGHTS[i]!;
  }
  const remainder = (sum * 10) % 11;
  return String(remainder === 10 ? 0 : remainder);
}

/**
 * Normaliza para 11 dígitos. Aceita 9 ou 10 dígitos (zeros à esquerda),
 * com ou sem máscara `##########-#`.
 */
export function normalizeRenavam(input: string): string | null {
  if (typeof input !== "string") return null;
  const digits = onlyDigits(input);
  if (digits.length < 9 || digits.length > 11) return null;
  return digits.padStart(11, "0");
}

export function formatRenavam(input: string): string {
  const normalized = normalizeRenavam(input);
  if (!normalized) return "";
  return `${normalized.slice(0, 10)}-${normalized.slice(10)}`;
}

/**
 * Valida o DV do RENAVAM. Não consulta DETRAN/SENATRAN.
 * Rejeita vazio, tamanho inválido e sequências com todos os dígitos iguais.
 */
export function isValidRenavam(input: string): boolean {
  if (typeof input !== "string" || input.trim() === "") return false;
  const normalized = normalizeRenavam(input);
  if (!normalized) return false;
  if (isAllSameDigit(normalized)) return false;
  return renavamCheckDigit(normalized.slice(0, 10)) === normalized[10];
}

/**
 * Gera um RENAVAM sintético de 11 dígitos com DV válido.
 */
export function generateRenavam(options: GenerateRenavamOptions = {}): string {
  const rng = options.rng ?? Math.random;
  for (let attempt = 0; attempt < 32; attempt += 1) {
    const base = randomDigits(10, rng);
    const dv = renavamCheckDigit(base);
    const value = `${base}${dv}`;
    if (isAllSameDigit(value)) continue;
    return options.masked ? formatRenavam(value) : value;
  }
  throw new Error("não foi possível gerar um RENAVAM fictício");
}

import { copyTextsEquivalent } from "./normalize";

const VITRINE_NEGATIVE_PATTERNS: RegExp[] = [
  /\bn[aã]o\s+envia\b/i,
  /\bsem\s+enviar\b/i,
  /\bsem\s+upload\b/i,
  /\bn[aã]o\s+precisa\s+de\s+conta\b/i,
  /\bn[aã]o\s+armazena\b/i,
  /\boffline-?only\b/i,
  /\bfict[ií]cios?\s+s[oó]\s+para\s+testes\b/i,
];

/**
 * Heurística barata: descrições de vitrine (cards/listagem) devem ser afirmativas.
 * Retorna trechos que parecem negativa de privacidade/upload.
 */
export function findVitrineNegativePhrases(text: string): string[] {
  const hits: string[] = [];
  for (const pattern of VITRINE_NEGATIVE_PATTERNS) {
    const match = text.match(pattern);
    if (match) hits.push(match[0]);
  }
  return hits;
}

export function isAffirmativeVitrineDescription(text: string): boolean {
  return findVitrineNegativePhrases(text).length === 0;
}

export function titleDescriptionDuplicate(title: string, description: string): boolean {
  return copyTextsEquivalent(title, description);
}

/** Comprimento útil para snippet SEO (1–2 frases). */
export function validateDescriptionLength(
  description: string,
  { min = 40, max = 320 } = {},
): { ok: boolean; length: number } {
  const length = description.trim().length;
  return { ok: length >= min && length <= max, length };
}
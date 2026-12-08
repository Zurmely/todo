/** Normaliza texto para comparação de tags, títulos e duplicatas (sem acentos, minúsculas). */
export function normalizeForCopyCompare(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Compara duas frases ignorando pontuação final e espaços extras. */
export function copyTextsEquivalent(a: string, b: string): boolean {
  const strip = (s: string) =>
    normalizeForCopyCompare(s.replace(/[.!?…]+$/u, "").replace(/\s+/g, " "));
  return strip(a) === strip(b);
}
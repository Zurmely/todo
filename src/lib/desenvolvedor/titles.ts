/** Portuguese H1 titles for Desenvolvedor tools keyed by registry slug. */
export const TITLE_PT: Record<string, string> = {
  "color-tools": "Seletor de cores",
  "regex-tester": "Testador de regex",
  base64: "Codificador Base64",
  "contrast-checker": "Verificador de contraste",
  "diff-checker": "Comparador de diferenças",
  "gerador-meta-tags": "Gerador de meta tags",
  "hash-generator": "Gerador de hash",
  "jwt-decoder": "Decodificador JWT",
  "timestamp-converter": "Conversor de timestamp",
  "url-cleaner": "Limpador de URL",
  "uuid-generator": "Gerador de UUID",
  "base64-decode": "Decodificador Base64",
  "base64-codec": "Base64 — codificar e decodificar",
  "url-codec": "URL — codificar e decodificar",
  "tradutor-codigo-binario": "Tradutor de código binário",
  "tabela-ascii": "Tabela ASCII",
  crc32: "Calcular CRC32",
  "totp-generator": "Gerador de código 2FA (TOTP)",
};

export function titleForSlug(slug: string, fallbackName: string): string {
  return TITLE_PT[slug] ?? fallbackName;
}

export function descriptionForSlug(slug: string, name: string): string {
  const base = titleForSlug(slug, name);
  return `${base} no navegador: processamento local, sem enviar dados a servidores.`;
}

export function keywordsForSlug(slug: string, name: string): string[] {
  const words = name
    .toLowerCase()
    .replace(/[^a-z0-9à-ú+\s/-]/gi, " ")
    .split(/\s+/)
    .filter(Boolean);
  return ["desenvolvedor", "ferramenta", slug.replace(/-/g, " "), ...words].slice(0, 12);
}
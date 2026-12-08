/**
 * Monta uma linha de intro para índice de categoria sem repetir o nome de cada ferramenta.
 */
export function buildCategoryListingIntro(categoryLabel: string, theme: string): string {
  const themeLine = theme.trim().replace(/[.!?…]+$/u, "");
  return `${themeLine}. Ferramentas de ${categoryLabel} no navegador.`;
}
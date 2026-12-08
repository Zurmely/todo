import type { CategoryId } from "@/tools/types";

/** Lucide icon name for each public category. One icon, used everywhere that category appears. */
export const CATEGORY_ICON_NAMES = {
  brasil: "IdCard",
  imagens: "Image",
  pdf: "FileText",
  dados: "Table2",
  desenvolvedor: "Code",
  texto: "Type",
  design: "Palette",
  arquivos: "Folder",
  utilidades: "Wrench",
  negocios: "Briefcase",
  social: "Share2",
  seguranca: "Shield",
  midia: "Clapperboard",
  matematica: "Calculator",
} as const satisfies Record<CategoryId, string>;

export function categoryAccentVar(id: CategoryId): string {
  return `var(--category-${id})`;
}

export function isCategoryId(value: string): value is CategoryId {
  return Object.hasOwn(CATEGORY_ICON_NAMES, value);
}

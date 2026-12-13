import { categoryIds } from "@/lib/categories";
import type { CategoryId } from "@/tools/types";

import type { AudienceId } from "./types";

/** Categories listed first for each persona; remaining ids follow default site order. */
export const AUDIENCE_CATEGORY_PRIORITY: Record<
  AudienceId,
  readonly CategoryId[] | null
> = {
  developer: ["desenvolvedor", "dados", "seguranca", "texto", "arquivos"],
  designer: ["design", "imagens", "social", "pdf", "desenvolvedor"],
  student: ["texto", "pdf", "matematica", "utilidades", "dados"],
  business: ["brasil", "negocios", "pdf", "dados", "utilidades"],
  creator: ["social", "imagens", "texto", "midia", "design"],
  general: null,
};

export const AUDIENCE_CATEGORY_LABEL_OVERRIDES: Partial<
  Record<AudienceId, Partial<Record<CategoryId, string>>>
> = {
  developer: {
    desenvolvedor: "Código (desenvolvedor)",
  },
  designer: {
    desenvolvedor: "Código (desenvolvedor CSS tools)",
  },
};

export function orderedCategoryIds(audience: AudienceId): CategoryId[] {
  const priority = AUDIENCE_CATEGORY_PRIORITY[audience];
  if (!priority) {
    return [...categoryIds];
  }
  const prioritized = new Set<CategoryId>(priority);
  const rest = categoryIds.filter((id) => !prioritized.has(id));
  return [...priority, ...rest];
}
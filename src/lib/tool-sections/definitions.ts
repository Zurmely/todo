import type { CategoryId } from "@/tools/types";

import type { CategorySectionPlan, ToolSectionDefinition } from "./types";

const areaSlugPrefix = "area-";

const matematicaAreas: ToolSectionDefinition = {
  id: "areas",
  titleKey: "areas",
  matches: (slug) => slug.startsWith(areaSlugPrefix),
};

const matematicaGeneral: ToolSectionDefinition = {
  id: "general",
  titleKey: "general",
  matches: (slug) => !slug.startsWith(areaSlugPrefix),
};

const plans: Partial<Record<CategoryId, CategorySectionPlan>> = {
  matematica: {
    categoryId: "matematica",
    sections: [matematicaAreas, matematicaGeneral],
  },
};

export function categorySectionPlan(categoryId: CategoryId): CategorySectionPlan | undefined {
  return plans[categoryId];
}

export function sectionForSlug(
  categoryId: CategoryId,
  slug: string,
): ToolSectionDefinition | undefined {
  const plan = categorySectionPlan(categoryId);
  if (!plan) return undefined;
  return plan.sections.find((section) => section.matches(slug));
}
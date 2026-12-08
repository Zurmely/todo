import type { CategoryId, ToolDefinition } from "@/tools/types";

import { categorySectionPlan } from "./definitions";
import type { ToolSectionDefinition, ToolSectionId } from "./types";

export type ToolSectionGroup = {
  section: ToolSectionDefinition;
  tools: ToolDefinition[];
};

export function groupToolsBySection(
  categoryId: CategoryId,
  tools: ToolDefinition[],
): ToolSectionGroup[] | null {
  const plan = categorySectionPlan(categoryId);
  if (!plan) return null;

  return plan.sections
    .map((section) => ({
      section,
      tools: tools.filter((tool) => section.matches(tool.slug)),
    }))
    .filter((group) => group.tools.length > 0);
}

export function sectionTitleFromCopy(
  sections: Record<string, string> | undefined,
  sectionId: ToolSectionId,
  fallback: string,
): string {
  return sections?.[sectionId] ?? fallback;
}
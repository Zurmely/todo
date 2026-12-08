import type { CategoryId } from "@/tools/types";

export type ToolSectionId = "areas" | "general";

export type ToolSectionDefinition = {
  id: ToolSectionId;
  /** Key under CategoryCopy.sections */
  titleKey: ToolSectionId;
  matches: (slug: string) => boolean;
};

export type CategorySectionPlan = {
  categoryId: CategoryId;
  sections: ToolSectionDefinition[];
};
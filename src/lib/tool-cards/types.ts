import type { CategoryId } from "@/tools/types";

import type { GeometricMarkId } from "./mark-glyphs";

/** Geometric silhouettes (Matemática) or Lucide icon keys (PascalCase). */
export type ToolCardMarkId = GeometricMarkId | (string & {});

export type ToolCardViewModel = {
  href: string;
  title: string;
  description: string;
  categoryId: CategoryId;
  markId: ToolCardMarkId;
};
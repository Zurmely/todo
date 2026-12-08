import type { CategoryId } from "@/tools/types";

import { marksBySlug } from "./marks-by-slug.generated";
import type { ToolCardMarkId } from "./types";

export function resolveToolCardMark(
  tool: Pick<{ slug: string; category: CategoryId }, "slug" | "category">,
): ToolCardMarkId {
  void tool.category;
  return marksBySlug[tool.slug] ?? "generic";
}
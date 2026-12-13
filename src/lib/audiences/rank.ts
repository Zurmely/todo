import { categories, type Category } from "@/lib/categories";
import { HOMEPAGE_MOST_USED_LIMIT, homepageMostUsed } from "@/lib/highlights";
import { featuredTools, tools, toolsIn, type ToolDefinition } from "@/tools";
import type { CategoryId } from "@/tools/types";
import {
  AUDIENCE_CATEGORY_LABEL_OVERRIDES,
  orderedCategoryIds,
} from "./personas";
import { AUDIENCE_CATEGORY_SCORE_DEFAULTS, AUDIENCE_SLUG_OVERRIDES } from "./scores";
import type { AudienceId } from "./types";

function toolKey(tool: Pick<ToolDefinition, "category" | "slug">): string {
  return `${tool.category}/${tool.slug}`;
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function categoriesFor(audience: AudienceId): Category[] {
  const order = orderedCategoryIds(audience);
  const byId = new Map(categories.map((category) => [category.id, category]));
  const labelOverrides = AUDIENCE_CATEGORY_LABEL_OVERRIDES[audience] ?? {};

  return order.map((id) => {
    const base = byId.get(id);
    if (!base) {
      throw new Error(`Unknown category id: ${id}`);
    }
    const label = labelOverrides[id] ?? base.label;
    return label === base.label ? base : { ...base, label };
  });
}

export function mostUsedFor(
  audience: AudienceId,
  limit = HOMEPAGE_MOST_USED_LIMIT,
): ToolDefinition[] {
  if (audience === "general") {
    return homepageMostUsed(limit);
  }

  const overrides = AUDIENCE_SLUG_OVERRIDES[audience];
  const categoryOrder = AUDIENCE_CATEGORY_SCORE_DEFAULTS[audience];
  const featured = featuredTools();
  const priorityRank: Record<ToolDefinition["priority"], number> = {
    p0: 0,
    p1: 1,
    p2: 2,
    p3: 3,
  };

  const picked: ToolDefinition[] = [];
  const seen = new Set<string>();

  const push = (tool: ToolDefinition | undefined) => {
    if (!tool || picked.length >= limit) return;
    const key = toolKey(tool);
    if (seen.has(key)) return;
    seen.add(key);
    picked.push(tool);
  };

  const nextInCategory = (category: CategoryId): ToolDefinition | undefined => {
    return toolsIn(category)
      .filter((tool) => !seen.has(toolKey(tool)))
      .sort(
        (a, b) =>
          Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
          priorityRank[a.priority] - priorityRank[b.priority] ||
          a.title.localeCompare(b.title, "pt-BR", { sensitivity: "base" }),
      )[0];
  };

  for (const slug of overrides) {
    push(getToolBySlug(slug));
  }

  const hasCategory = (category: CategoryId) =>
    picked.some((tool) => tool.category === category);

  for (const category of categoryOrder) {
    if (picked.length >= limit) break;
    if (hasCategory(category)) continue;
    push(nextInCategory(category));
  }

  for (const category of categoryOrder) {
    if (picked.length >= limit) break;
    push(nextInCategory(category));
  }

  for (const tool of featured) {
    if (picked.length >= limit) break;
    push(tool);
  }

  return picked;
}
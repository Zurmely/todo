import { categories, type Category } from "@/lib/categories";
import type { CategoryId, ToolDefinition } from "@/tools/types";

import { loadAllToolCopy, loadCategoryCopy, loadToolCopy } from "./load";
import type { Locale } from "./locales";
import { localizePath } from "./path";
import type { CategoryCopyMap, ToolCopy, ToolCopyMap } from "./types";

export type LocalizedTool = ToolDefinition & {
  title: string;
  description: string;
};

export function applyToolCopy(tool: ToolDefinition, entry: ToolCopy | undefined): LocalizedTool {
  return {
    ...tool,
    title: entry?.title ?? tool.title,
    description: entry?.description ?? tool.description,
    limitations: entry?.limitations ?? tool.limitations,
  };
}

export function localizeTool(tool: ToolDefinition, copy: ToolCopyMap): LocalizedTool {
  return applyToolCopy(tool, copy[tool.slug]);
}

export async function localizeToolFor(
  tool: ToolDefinition,
  locale: Locale,
): Promise<LocalizedTool> {
  const copy = await loadToolCopy(locale, tool.category);
  return localizeTool(tool, copy);
}

export function localizeCategories(
  locale: Locale,
  copy: CategoryCopyMap,
): Category[] {
  void locale;
  return categories.map((category) => ({
    ...category,
    label: copy[category.id]?.label ?? category.label,
    description: copy[category.id]?.description ?? category.description,
  }));
}

export async function localizedCategories(locale: Locale): Promise<Category[]> {
  return localizeCategories(locale, await loadCategoryCopy(locale));
}

export function localizedCategoryPath(slug: CategoryId, locale: Locale): string {
  return localizePath(`/${slug}`, locale);
}

export function localizedToolPath(
  tool: Pick<ToolDefinition, "category" | "slug">,
  locale: Locale,
): string {
  return localizePath(`/${tool.category}/${tool.slug}`, locale);
}

export async function localizedToolsIn(
  category: CategoryId,
  locale: Locale,
  tools: ToolDefinition[],
): Promise<LocalizedTool[]> {
  const copy = await loadToolCopy(locale, category);
  return tools.map((tool) => localizeTool(tool, copy));
}

export async function toolCopyByCategory(
  locale: Locale,
): Promise<Partial<Record<CategoryId, ToolCopyMap>>> {
  return loadAllToolCopy(locale);
}

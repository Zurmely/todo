import type { CategoryId, ToolDefinition } from "./types";

export type { CategoryId, Priority, ToolDefinition, ToolSource } from "./types";
export { defineTool } from "./define";

/**
 * Build-time registry. Tool cards append entries here; this PR ships the
 * contract with an empty list so later agents can land islands separately.
 */
export const tools: ToolDefinition[] = [];

const seen = new Set<string>();
for (const tool of tools) {
  const key = `${tool.category}/${tool.slug}`;
  if (seen.has(key)) {
    throw new Error(`Duplicate tool registry entry: ${key}`);
  }
  seen.add(key);
}

export function getTool(
  category: string,
  slug: string,
): ToolDefinition | undefined {
  return tools.find((tool) => tool.category === category && tool.slug === slug);
}

export function toolsIn(category: CategoryId): ToolDefinition[] {
  return tools.filter((tool) => tool.category === category);
}

export function featuredTools(): ToolDefinition[] {
  const featured = tools.filter((tool) => tool.featured);
  if (featured.length > 0) return featured;
  return tools.filter((tool) => tool.priority === "p0");
}

export function toolPath(tool: Pick<ToolDefinition, "category" | "slug">): string {
  return `/${tool.category}/${tool.slug}`;
}

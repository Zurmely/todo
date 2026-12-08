import { desenvolvedorTools } from "./desenvolvedor/bundle";
import type { CategoryId, ToolDefinition } from "./types";
import { imagensTools } from "./imagens";
import { pdfTools } from "./pdf";
import { textoUtilidadesTools } from "./texto-utilidades.generated";

export type { CategoryId, Priority, ToolDefinition, ToolSource } from "./types";
export { defineTool } from "./define";

export const tools: ToolDefinition[] = [
  ...textoUtilidadesTools,
  ...imagensTools,
  ...desenvolvedorTools,
  ...pdfTools,
];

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
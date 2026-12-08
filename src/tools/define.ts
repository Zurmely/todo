import {
  BRASIL_FICTITIOUS_DATA_LIMITATIONS,
  normalizeRegistryKeywords,
} from "@/lib/copy";
import type { ToolDefinition } from "./types";

export function defineTool(definition: ToolDefinition): ToolDefinition {
  const keywords = normalizeRegistryKeywords({
    slug: definition.slug,
    title: definition.title,
    keywords: definition.keywords,
  });

  const limitations =
    definition.limitations ??
    (definition.category === "brasil"
      ? [...BRASIL_FICTITIOUS_DATA_LIMITATIONS]
      : undefined);

  return {
    ...definition,
    keywords,
    limitations,
  };
}
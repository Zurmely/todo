import { toolsIn, type ToolDefinition } from "@/tools";

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim();
}

function pairStem(slug: string): string {
  return slug.replace(/^(gerador|validador)-/, "");
}

function tokensOf(tool: ToolDefinition): string[] {
  return [tool.slug, tool.title, ...(tool.keywords ?? []), ...(tool.aliases ?? [])]
    .flatMap((value) => normalize(value).split(/[\s/-]+/))
    .filter((token) => token.length > 2);
}

function scoreRelated(tool: ToolDefinition, other: ToolDefinition): number {
  let score = 0;
  const stem = pairStem(tool.slug);
  const otherStem = pairStem(other.slug);
  if (stem !== tool.slug && stem === otherStem) score += 100;

  const self = new Set(tokensOf(tool));
  for (const token of tokensOf(other)) {
    if (self.has(token)) score += 8;
  }

  if (other.featured) score += 5;
  if (other.priority === "p0") score += 2;
  return score;
}

export function relatedTools(tool: ToolDefinition, limit = 4): ToolDefinition[] {
  return toolsIn(tool.category)
    .filter((entry) => entry.slug !== tool.slug)
    .map((entry) => ({ entry, score: scoreRelated(tool, entry) }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.entry.title.localeCompare(b.entry.title, "pt-BR", { sensitivity: "base" }),
    )
    .slice(0, limit)
    .map((item) => item.entry);
}

import { featuredTools, getTool, type ToolDefinition } from "@/tools";

export const BRASIL_FEATURED_SLUGS = [
  "gerador-cpf",
  "gerador-cnpj",
  "pix-payload-qr",
  "boleto-linha-digitavel",
] as const;

export const BRASIL_FEATURED_SHORT: Record<(typeof BRASIL_FEATURED_SLUGS)[number], string> = {
  "gerador-cpf": "CPF",
  "gerador-cnpj": "CNPJ",
  "pix-payload-qr": "PIX",
  "boleto-linha-digitavel": "Boleto",
};

export function brasilFeaturedKey(tool: Pick<ToolDefinition, "category" | "slug">): string {
  return `${tool.category}/${tool.slug}`;
}

export function brasilFeaturedTools(): ToolDefinition[] {
  return BRASIL_FEATURED_SLUGS.map((slug) => getTool("brasil", slug)).filter(
    (tool): tool is ToolDefinition => Boolean(tool),
  );
}

export function isBrasilFeatured(tool: Pick<ToolDefinition, "category" | "slug">): boolean {
  return tool.category === "brasil" && (BRASIL_FEATURED_SLUGS as readonly string[]).includes(tool.slug);
}

/** Diverse “most used” strip for the homepage, excluding the Brasil hero tools. */
export function homepageMostUsed(limit = 6): ToolDefinition[] {
  const skip = new Set(brasilFeaturedTools().map(brasilFeaturedKey));
  const candidates = featuredTools().filter((tool) => !skip.has(brasilFeaturedKey(tool)));
  const picked: ToolDefinition[] = [];
  const seenCategory = new Set<string>();

  for (const tool of candidates) {
    if (picked.length >= limit) break;
    if (seenCategory.has(tool.category)) continue;
    seenCategory.add(tool.category);
    picked.push(tool);
  }

  for (const tool of candidates) {
    if (picked.length >= limit) break;
    if (picked.includes(tool)) continue;
    picked.push(tool);
  }

  return picked;
}

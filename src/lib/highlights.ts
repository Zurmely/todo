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

export const HOMEPAGE_MOST_USED_LIMIT = 18;

/** Diverse “most used” strip for the homepage, including popular Brasil tools. */
export function homepageMostUsed(limit = HOMEPAGE_MOST_USED_LIMIT): ToolDefinition[] {
  const featured = featuredTools();
  const picked: ToolDefinition[] = [];
  const seen = new Set<string>();

  const push = (tool: ToolDefinition | undefined) => {
    if (!tool || picked.length >= limit) return;
    const key = brasilFeaturedKey(tool);
    if (seen.has(key)) return;
    seen.add(key);
    picked.push(tool);
  };

  for (const slug of BRASIL_FEATURED_SLUGS) {
    push(getTool("brasil", slug));
  }

  const seenCategory = new Set(picked.map((tool) => tool.category));
  for (const tool of featured) {
    if (picked.length >= limit) break;
    if (seenCategory.has(tool.category)) continue;
    seenCategory.add(tool.category);
    push(tool);
  }

  for (const tool of featured) {
    if (picked.length >= limit) break;
    push(tool);
  }

  return picked;
}

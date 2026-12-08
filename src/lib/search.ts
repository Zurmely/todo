import { categories, type Category } from "@/lib/categories";
import { tools, toolPath } from "@/tools";
import type { CategoryId } from "@/tools/types";

export type SearchItem = {
  kind: "tool" | "category";
  title: string;
  description: string;
  href: string;
  category: CategoryId;
  categoryLabel: string;
  keywords: string[];
};

const CATEGORY_SYNONYMS: Record<CategoryId, string[]> = {
  brasil: ["cpf", "cnpj", "rg", "cnh", "pix", "boleto", "cep", "documento"],
  imagens: ["imagem", "foto", "png", "jpg", "webp", "compressor"],
  pdf: ["pdf", "merge", "juntar", "comprimir pdf"],
  dados: ["csv", "json", "planilha", "tabela"],
  desenvolvedor: ["dev", "regex", "base64", "json"],
  texto: ["texto", "contar", "markdown"],
  design: ["cor", "gradient", "paleta"],
  arquivos: ["arquivo", "zip", "mime"],
  utilidades: ["qr", "qr code", "util"],
  negocios: ["recibo", "nota", "invoice"],
  social: ["legenda", "hashtag"],
  seguranca: ["senha", "password", "hash"],
  midia: ["video", "audio", "gif"],
  matematica: ["calculadora", "porcentagem", "juros"],
};

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim();
}

export function buildSearchIndex(): SearchItem[] {
  const categoryItems: SearchItem[] = categories.map((category) => ({
    kind: "category",
    title: category.label,
    description: category.description,
    href: `/${category.slug}`,
    category: category.id,
    categoryLabel: category.label,
    keywords: [category.slug, category.label, ...CATEGORY_SYNONYMS[category.id]],
  }));

  const toolItems: SearchItem[] = tools.map((tool) => {
    const category = categories.find((entry) => entry.id === tool.category) as Category;
    return {
      kind: "tool",
      title: tool.title,
      description: tool.description,
      href: toolPath(tool),
      category: tool.category,
      categoryLabel: category.label,
      keywords: [
        tool.slug,
        tool.title,
        ...(tool.keywords ?? []),
        ...(tool.aliases ?? []),
      ],
    };
  });

  return [...toolItems, ...categoryItems];
}

function haystackFor(item: SearchItem): string {
  return [item.title, item.description, item.href, item.categoryLabel, ...item.keywords]
    .map(normalize)
    .join(" ");
}

function scoreItem(item: SearchItem, tokens: string[]): number {
  if (tokens.length === 0) return 0;
  const haystack = haystackFor(item);
  let score = 0;
  for (const token of tokens) {
    if (!haystack.includes(token)) return 0;
    if (haystack.startsWith(token) || haystack.includes(` ${token}`)) {
      score += 3;
    } else {
      score += 1;
    }
  }
  if (item.kind === "tool") score += 1;
  return score;
}

/** Default palette listing when the query is empty: categories first, then tools. */
export function defaultSearchResults(items: SearchItem[], limit = 16): SearchItem[] {
  const categories = items.filter((item) => item.kind === "category");
  const tools = items.filter((item) => item.kind === "tool");
  return [...categories, ...tools].slice(0, limit);
}

export function searchItems(query: string, items: SearchItem[]): SearchItem[] {
  const trimmed = query.trim();
  if (!trimmed) return defaultSearchResults(items);

  const tokens = normalize(trimmed)
    .split(/\s+/)
    .filter(Boolean);

  return items
    .map((item) => ({ item, score: scoreItem(item, tokens) }))
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.item.title.localeCompare(b.item.title, "pt-BR", { sensitivity: "base" }),
    )
    .map((entry) => entry.item)
    .slice(0, 24);
}

export function groupByCategory(items: SearchItem[]): { label: string; items: SearchItem[] }[] {
  const order: string[] = [];
  const groups = new Map<string, SearchItem[]>();
  for (const item of items) {
    const label = item.kind === "category" ? "Categorias" : item.categoryLabel;
    if (!groups.has(label)) {
      groups.set(label, []);
      order.push(label);
    }
    groups.get(label)!.push(item);
  }
  return order.map((label) => ({ label, items: groups.get(label)! }));
}

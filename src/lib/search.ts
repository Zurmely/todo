import { categories, type Category } from "@/lib/categories";
import { BRASIL_FEATURED_SLUGS, isBrasilFeatured } from "@/lib/highlights";
import {
  defaultLocale,
  loadAllToolCopy,
  loadCategoryCopy,
  localizeCategories,
  localizePath,
  localizeTool,
  localeMeta,
  type Locale,
} from "@/lib/i18n";
import { tools, toolPath } from "@/tools";
import type { CategoryId, ToolDefinition } from "@/tools/types";

export const OPEN_SEARCH_EVENT = "ferramentas:open-search";

export function requestOpenSearch() {
  window.dispatchEvent(new Event(OPEN_SEARCH_EVENT));
}

export type SearchItem = {
  kind: "tool" | "category";
  title: string;
  description: string;
  href: string;
  slug: string;
  category: CategoryId;
  categoryLabel: string;
  keywords: string[];
  featured?: boolean;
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
  return assembleIndex(defaultLocale, categories, tools);
}

export async function buildLocalizedSearchIndex(locale: Locale): Promise<SearchItem[]> {
  const localizedCats = localizeCategories(locale, await loadCategoryCopy(locale));
  const copyByCategory = await loadAllToolCopy(locale);
  const localizedTools = tools.map((tool) =>
    localizeTool(tool, copyByCategory[tool.category] ?? {}),
  );
  return assembleIndex(locale, localizedCats, localizedTools);
}

function assembleIndex(
  locale: Locale,
  categoryList: Category[],
  toolList: ToolDefinition[],
): SearchItem[] {
  const categoryItems: SearchItem[] = categoryList.map((category) => ({
    kind: "category",
    title: category.label,
    description: category.description,
    href: localizePath(`/${category.slug}`, locale),
    slug: category.slug,
    category: category.id,
    categoryLabel: category.label,
    keywords: [category.slug, category.label, ...CATEGORY_SYNONYMS[category.id]],
  }));

  const toolItems: SearchItem[] = toolList.map((tool) => {
    const category = categoryList.find((entry) => entry.id === tool.category) as Category;
    const original = tools.find((entry) => entry.category === tool.category && entry.slug === tool.slug);
    return {
      kind: "tool",
      title: tool.title,
      description: tool.description,
      href: localizePath(toolPath(tool), locale),
      slug: tool.slug,
      category: tool.category,
      categoryLabel: category.label,
      featured: Boolean(tool.featured) || isBrasilFeatured(tool),
      keywords: [
        tool.slug,
        tool.title,
        original?.title ?? tool.title,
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
  if (item.featured) score += 2;
  return score;
}

/** Default palette listing when the query is empty: categories, then featured Brasil tools. */
export function defaultSearchResults(items: SearchItem[], limit = 16): SearchItem[] {
  const cats = items.filter((item) => item.kind === "category");
  const toolItems = items.filter((item) => item.kind === "tool");
  const brasilHero = BRASIL_FEATURED_SLUGS.map((slug) =>
    toolItems.find((item) => item.category === "brasil" && item.slug === slug),
  ).filter((item): item is SearchItem => Boolean(item));
  const heroSlugs = new Set(BRASIL_FEATURED_SLUGS as readonly string[]);
  const otherFeatured = toolItems.filter(
    (item) => item.featured && !(item.category === "brasil" && heroSlugs.has(item.slug)),
  );
  const rest = toolItems.filter(
    (item) => !item.featured && !(item.category === "brasil" && heroSlugs.has(item.slug)),
  );
  return [...cats, ...brasilHero, ...otherFeatured, ...rest].slice(0, limit);
}

export function searchItems(
  query: string,
  items: SearchItem[],
  locale: Locale = defaultLocale,
): SearchItem[] {
  const trimmed = query.trim();
  if (!trimmed) return defaultSearchResults(items);

  const tokens = normalize(trimmed)
    .split(/\s+/)
    .filter(Boolean);

  const collator = localeMeta[locale].bcp47;

  return items
    .map((item) => ({ item, score: scoreItem(item, tokens) }))
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.item.title.localeCompare(b.item.title, collator, { sensitivity: "base" }),
    )
    .map((entry) => entry.item)
    .slice(0, 24);
}

export function groupByCategory(
  items: SearchItem[],
  categoryGroupLabel = "Categorias",
): { label: string; items: SearchItem[] }[] {
  const order: string[] = [];
  const groups = new Map<string, SearchItem[]>();
  for (const item of items) {
    const label = item.kind === "category" ? categoryGroupLabel : item.categoryLabel;
    if (!groups.has(label)) {
      groups.set(label, []);
      order.push(label);
    }
    groups.get(label)!.push(item);
  }
  return order.map((label) => ({ label, items: groups.get(label)! }));
}

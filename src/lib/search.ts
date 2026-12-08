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

export function searchItems(query: string, items: SearchItem[]): SearchItem[] {
  const needle = normalize(query);
  if (!needle) return items.slice(0, 12);

  return items
    .map((item) => {
      const haystack = [item.title, item.description, item.href, ...item.keywords]
        .map(normalize)
        .join(" ");
      const score = haystack.includes(needle)
        ? item.kind === "tool"
          ? 2
          : 1
        : 0;
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, "pt-BR"))
    .map((entry) => entry.item);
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

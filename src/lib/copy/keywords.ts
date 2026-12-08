import { normalizeForCopyCompare } from "./normalize";

export type KeywordPolicyInput = {
  slug: string;
  title: string;
  keywords: string[];
};

/** Tag que repete o título ou o slug da ferramenta (política de copy). */
export function keywordMatchesTitleOrSlug(
  keyword: string,
  { slug, title }: Pick<KeywordPolicyInput, "slug" | "title">,
): boolean {
  const key = normalizeForCopyCompare(keyword);
  if (!key) return true;
  return key === normalizeForCopyCompare(title) || key === normalizeForCopyCompare(slug);
}

/** Remove tags iguais ao título ou ao slug; deduplica preservando ordem. */
export function stripTitleMatchingTags(input: KeywordPolicyInput): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of input.keywords) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (keywordMatchesTitleOrSlug(trimmed, input)) continue;
    const key = normalizeForCopyCompare(trimmed);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
  }
  return out;
}

export function normalizeRegistryKeywords(input: KeywordPolicyInput): string[] {
  return stripTitleMatchingTags(input);
}

export function listKeywordPolicyViolations(
  tool: KeywordPolicyInput & { category?: string },
): string[] {
  const violations: string[] = [];
  for (const keyword of tool.keywords) {
    if (keywordMatchesTitleOrSlug(keyword, tool)) {
      violations.push(`keyword "${keyword}" repete título ou slug`);
    }
  }
  const normalized = tool.keywords.map((k) => normalizeForCopyCompare(k));
  const dupes = normalized.filter((k, i) => normalized.indexOf(k) !== i);
  if (dupes.length) {
    violations.push(`keywords duplicadas: ${[...new Set(dupes)].join(", ")}`);
  }
  return violations;
}
import type { CategoryId } from "@/tools/types";

import { isAffirmativeVitrineDescription, titleDescriptionDuplicate } from "./description";
import { keywordMatchesTitleOrSlug } from "./keywords";

const EVERYDAY_JARGON =
  /\b(web crypto|wasm|rasteriz|entropia|entropy|payload|client-side|checksum|hash(?:es)?)\b/i;

/** Card/search/category snippet: hide duplicate titles, negative hooks, and jargon. */
export function vitrineDescription(
  title: string,
  description: string,
  category?: CategoryId,
): string | undefined {
  const text = description.trim();
  if (!text) return undefined;
  if (titleDescriptionDuplicate(title, text)) return undefined;
  if (!isAffirmativeVitrineDescription(text)) return undefined;
  if (/\bnada\s+[eé]\s+enviad/i.test(text) || /\bnothing\s+is\s+sent\b/i.test(text)) {
    return undefined;
  }
  if (category !== "desenvolvedor" && EVERYDAY_JARGON.test(text)) {
    return undefined;
  }
  return text;
}

/** Hide a badge that repeats the tool title or slug. */
export function vitrineBadge(
  title: string,
  badge: string | undefined,
  slug = "",
): string | undefined {
  const label = badge?.trim();
  if (!label) return undefined;
  if (keywordMatchesTitleOrSlug(label, { slug, title })) return undefined;
  return label;
}

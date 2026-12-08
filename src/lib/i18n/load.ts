import type { CategoryId } from "@/tools/types";

import { defaultLocale, type Locale } from "./locales";
import type { CategoryCopyMap, SharedMessages, ToolCopyMap } from "./types";

/**
 * Non-eager globs: Vite emits one chunk per JSON file. Callers must pass a
 * single locale (and, for tools, a single category) so islands never download
 * the other five dictionaries.
 */
const sharedModules = import.meta.glob<SharedMessages | { default: SharedMessages }>(
  "./messages/*.json",
);

const categoryModules = import.meta.glob<
  CategoryCopyMap | { default: CategoryCopyMap }
>("./messages/*/categories.json");

const toolModules = import.meta.glob<ToolCopyMap | { default: ToolCopyMap }>(
  "./messages/*/tools/*.json",
);

function unwrap<T>(mod: T | { default: T }): T {
  if (mod && typeof mod === "object" && "default" in mod) {
    return (mod as { default: T }).default;
  }
  return mod as T;
}

function sharedKey(locale: Locale): string {
  return `./messages/${locale}.json`;
}

function categoryKey(locale: Locale): string {
  return `./messages/${locale}/categories.json`;
}

function toolKey(locale: Locale, category: CategoryId): string {
  return `./messages/${locale}/tools/${category}.json`;
}

export async function loadShared(locale: Locale): Promise<SharedMessages> {
  const loader = sharedModules[sharedKey(locale)] ?? sharedModules[sharedKey(defaultLocale)];
  if (!loader) {
    throw new Error(`Missing shared locale dictionary for "${locale}"`);
  }
  return unwrap(await loader());
}

export async function loadCategoryCopy(locale: Locale): Promise<CategoryCopyMap> {
  const loader =
    categoryModules[categoryKey(locale)] ?? categoryModules[categoryKey(defaultLocale)];
  if (!loader) return {};
  return unwrap(await loader());
}

export async function loadToolCopy(
  locale: Locale,
  category: CategoryId,
): Promise<ToolCopyMap> {
  const loader =
    toolModules[toolKey(locale, category)] ??
    toolModules[toolKey(defaultLocale, category)];
  if (!loader) return {};
  return unwrap(await loader());
}

/** Build-time helper: all category tool maps for one locale (search index). */
export async function loadAllToolCopy(
  locale: Locale,
): Promise<Partial<Record<CategoryId, ToolCopyMap>>> {
  const prefix = `./messages/${locale}/tools/`;
  const fallbackPrefix = `./messages/${defaultLocale}/tools/`;
  const out: Partial<Record<CategoryId, ToolCopyMap>> = {};

  for (const [path, loader] of Object.entries(toolModules)) {
    let category: string | undefined;
    if (path.startsWith(prefix)) {
      category = path.slice(prefix.length).replace(/\.json$/, "");
    } else if (locale !== defaultLocale && path.startsWith(fallbackPrefix)) {
      category = path.slice(fallbackPrefix.length).replace(/\.json$/, "");
    }
    if (!category || out[category as CategoryId]) continue;
    out[category as CategoryId] = unwrap(await loader());
  }
  return out;
}

/** Paths known to the glob — used in tests to prove chunks are split, not eager. */
export function sharedDictionaryPaths(): string[] {
  return Object.keys(sharedModules);
}

export function toolDictionaryPaths(): string[] {
  return Object.keys(toolModules);
}

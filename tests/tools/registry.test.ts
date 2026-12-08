import { describe, expect, it } from "vitest";

import { categoryIds } from "@/lib/categories";
import {
  keywordMatchesTitleOrSlug,
  normalizeForCopyCompare,
} from "@/lib/copy";
import { getTool, tools, toolsIn } from "@/tools";
import type { CategoryId } from "@/tools/types";

const known = new Set(categoryIds);

describe("tool registry", () => {
  it("has unique category/slug pairs", () => {
    const keys = tools.map((tool) => `${tool.category}/${tool.slug}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("uses known CategoryId values", () => {
    for (const tool of tools) {
      expect(known.has(tool.category)).toBe(true);
    }
  });

  it("requires dependsOn for every tool card", () => {
    for (const tool of tools) {
      expect(tool.dependsOn.length).toBeGreaterThan(0);
    }
  });

  it("looks up tools by category and slug", () => {
    expect(getTool("brasil", "missing")).toBeUndefined();
    expect(toolsIn("brasil").length).toBeGreaterThan(0);
    expect(getTool("brasil", "gerador-cpf")?.slug).toBe("gerador-cpf");
  });

  it("only allows CategoryId slugs in the public map", () => {
    const ids: CategoryId[] = [...categoryIds];
    expect(ids).not.toContain("site" as CategoryId);
  });

  it("keeps keywords aligned with copy policy (no title/slug duplicates)", () => {
    const offenders: string[] = [];
    for (const tool of tools) {
      const seen = new Set<string>();
      for (const keyword of tool.keywords) {
        if (keywordMatchesTitleOrSlug(keyword, tool)) {
          offenders.push(`${tool.category}/${tool.slug}: "${keyword}" = título ou slug`);
        }
        const key = normalizeForCopyCompare(keyword);
        if (seen.has(key)) {
          offenders.push(`${tool.category}/${tool.slug}: keyword duplicada "${keyword}"`);
        }
        seen.add(key);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("applies Brasil limitations only on tool records, not on cards", () => {
    const brasil = tools.filter((t) => t.category === "brasil");
    expect(brasil.length).toBeGreaterThan(0);
    for (const tool of brasil) {
      expect(tool.limitations?.length).toBeGreaterThan(0);
    }
  });
});

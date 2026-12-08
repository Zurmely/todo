import { describe, expect, it } from "vitest";

import { categoryIds } from "@/lib/categories";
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
});

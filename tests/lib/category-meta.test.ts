import { describe, expect, it } from "vitest";

import { categoryIds } from "@/lib/categories";
import { CATEGORY_ICON_NAMES, categoryAccentVar } from "@/lib/category-meta";

describe("category meta", () => {
  it("maps every public category to a unique Lucide icon name", () => {
    expect(Object.keys(CATEGORY_ICON_NAMES).sort()).toEqual([...categoryIds].sort());
    const names = Object.values(CATEGORY_ICON_NAMES);
    expect(new Set(names).size).toBe(names.length);
  });

  it("exposes a stable CSS accent token per category", () => {
    expect(categoryAccentVar("brasil")).toBe("var(--category-brasil)");
    expect(categoryAccentVar("pdf")).toBe("var(--category-pdf)");
  });
});

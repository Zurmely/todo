import { describe, expect, it } from "vitest";

import { buildSearchIndex, defaultSearchResults, searchItems } from "@/lib/search";

describe("search", () => {
  const items = buildSearchIndex();

  it("indexes public categories", () => {
    expect(items.some((item) => item.href === "/brasil")).toBe(true);
  });

  it("finds brasil via cpf synonym", () => {
    const results = searchItems("cpf", items);
    expect(results.some((item) => item.href === "/brasil")).toBe(true);
  });

  it("finds pix", () => {
    const results = searchItems("pix", items);
    expect(results.some((item) => item.category === "brasil")).toBe(true);
  });

  it("supports multi-word queries", () => {
    const results = searchItems("merge pdf", items);
    expect(results.some((item) => item.href.includes("/pdf/"))).toBe(true);
  });

  it("lists categories before tools when query is empty", () => {
    const results = defaultSearchResults(items, 4);
    expect(results.every((item, index) => (index === 0 ? item.kind === "category" : true))).toBe(
      true,
    );
  });
});

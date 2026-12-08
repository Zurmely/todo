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

  it("surfaces CPF in the empty palette after categories", () => {
    const results = defaultSearchResults(items, 20);
    expect(results.some((item) => item.href === "/brasil/gerador-cpf")).toBe(true);
  });

  it("keeps prefixed locale paths in the localized index", async () => {
    const { buildLocalizedSearchIndex } = await import("@/lib/search");
    const en = await buildLocalizedSearchIndex("en");
    expect(en.some((item) => item.href === "/en/brasil/gerador-cpf")).toBe(true);
    expect(en.some((item) => item.href === "/brasil/gerador-cpf")).toBe(false);
  });
});

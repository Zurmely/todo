import { describe, expect, it } from "vitest";

import { buildSearchIndex, searchItems } from "@/lib/search";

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
});

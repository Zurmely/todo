import { describe, expect, it } from "vitest";

import {
  BRASIL_FEATURED_SLUGS,
  brasilFeaturedTools,
  homepageMostUsed,
  isBrasilFeatured,
} from "@/lib/highlights";

describe("homepage highlights", () => {
  it("resolves CPF, CNPJ, PIX and boleto from the registry", () => {
    const featured = brasilFeaturedTools();
    expect(featured.map((tool) => tool.slug)).toEqual([...BRASIL_FEATURED_SLUGS]);
    expect(featured.every((tool) => tool.category === "brasil")).toBe(true);
  });

  it("keeps Brasil hero tools out of the most-used strip", () => {
    const mostUsed = homepageMostUsed(6);
    expect(mostUsed.length).toBeLessThanOrEqual(6);
    expect(mostUsed.some(isBrasilFeatured)).toBe(false);
  });

  it("diversifies most-used tools by category first", () => {
    const mostUsed = homepageMostUsed(6);
    const categories = mostUsed.map((tool) => tool.category);
    expect(new Set(categories).size).toBe(categories.length);
  });
});

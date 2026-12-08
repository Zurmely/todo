import { describe, expect, it } from "vitest";

import {
  BRASIL_FEATURED_SLUGS,
  brasilFeaturedTools,
  homepageMostUsed,
} from "@/lib/highlights";

describe("homepage highlights", () => {
  it("resolves CPF, CNPJ, PIX and boleto from the registry", () => {
    const featured = brasilFeaturedTools();
    expect(featured.map((tool) => tool.slug)).toEqual([...BRASIL_FEATURED_SLUGS]);
    expect(featured.every((tool) => tool.category === "brasil")).toBe(true);
  });

  it("puts popular Brasil tools in the most-used strip with more than six cards", () => {
    const mostUsed = homepageMostUsed();
    expect(mostUsed.length).toBeGreaterThan(6);
    expect(mostUsed.map((tool) => tool.slug)).toEqual(
      expect.arrayContaining([...BRASIL_FEATURED_SLUGS]),
    );
  });

  it("spreads most-used tools across categories", () => {
    const mostUsed = homepageMostUsed();
    const categories = mostUsed.map((tool) => tool.category);
    expect(new Set(categories).size).toBeGreaterThanOrEqual(10);
  });
});

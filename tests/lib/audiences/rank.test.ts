import { describe, expect, it } from "vitest";

import { categories, categoryIds } from "@/lib/categories";
import { homepageMostUsed } from "@/lib/highlights";
import type { AudienceId } from "@/lib/audiences/types";
import { AUDIENCE_SLUG_OVERRIDES } from "@/lib/audiences/scores";
import {
  categoriesFor,
  getToolBySlug,
  mostUsedFor,
} from "@/lib/audiences/rank";
import type { CategoryId } from "@/tools/types";

const PERSONAS: Exclude<AudienceId, "general">[] = [
  "developer",
  "designer",
  "student",
  "business",
  "creator",
];

describe("audience slug overrides", () => {
  it("resolve every override slug in the tool registry", () => {
    const missing: string[] = [];
    for (const audience of PERSONAS) {
      for (const slug of AUDIENCE_SLUG_OVERRIDES[audience]) {
        if (!getToolBySlug(slug)) {
          missing.push(`${audience}: ${slug}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
});

describe("categoriesFor", () => {
  it("keeps the default order for general", () => {
    expect(categoriesFor("general").map((c) => c.id)).toEqual(categoryIds);
    expect(categoriesFor("general")).toEqual(categories);
  });

  it("includes every public category for each persona", () => {
    for (const audience of [...PERSONAS, "general"] as AudienceId[]) {
      const ids = categoriesFor(audience).map((c) => c.id);
      expect(new Set(ids)).toEqual(new Set(categoryIds));
      expect(ids).toHaveLength(categoryIds.length);
    }
  });

  it("puts persona priorities first", () => {
    expect(categoriesFor("developer").slice(0, 5).map((c) => c.id)).toEqual([
      "desenvolvedor",
      "dados",
      "seguranca",
      "texto",
      "arquivos",
    ]);
    expect(categoriesFor("business")[0]?.id).toBe("brasil");
    expect(categoriesFor("creator").slice(0, 3).map((c) => c.id)).toEqual([
      "social",
      "imagens",
      "texto",
    ]);
  });

  it("applies label overlays without hiding categories", () => {
    const developerDev = categoriesFor("developer").find(
      (c) => c.id === "desenvolvedor",
    );
    expect(developerDev?.label).toBe("Código (desenvolvedor)");

    const designerDev = categoriesFor("designer").find(
      (c) => c.id === "desenvolvedor",
    );
    expect(designerDev?.label).toBe("Código (desenvolvedor CSS tools)");
  });
});

describe("mostUsedFor", () => {
  it("matches the legacy homepage strip for general", () => {
    expect(mostUsedFor("general").map((t) => t.slug)).toEqual(
      homepageMostUsed().map((t) => t.slug),
    );
  });

  it("includes pinned slugs for each persona", () => {
    for (const audience of PERSONAS) {
      const slugs = mostUsedFor(audience).map((t) => t.slug);
      expect(slugs).toEqual(
        expect.arrayContaining([...AUDIENCE_SLUG_OVERRIDES[audience]]),
      );
    }
  });

  it("spreads suggestions across multiple categories", () => {
    for (const audience of PERSONAS) {
      const categoriesUsed = mostUsedFor(audience).map((t) => t.category);
      expect(new Set(categoriesUsed).size).toBeGreaterThanOrEqual(4);
    }
  });

  it("respects the most-used limit", () => {
    expect(mostUsedFor("developer", 8).length).toBe(8);
  });

  it("lists developer overrides with expected categories", () => {
    const bySlug = new Map(
      mostUsedFor("developer").map((t) => [t.slug, t.category] as const),
    );
    const expected: Record<string, CategoryId> = {
      "json-formatter": "dados",
      "uuid-generator": "desenvolvedor",
      "jwt-decoder": "desenvolvedor",
      "regex-tester": "desenvolvedor",
      "hash-generator": "desenvolvedor",
      base64: "desenvolvedor",
    };
    for (const [slug, category] of Object.entries(expected)) {
      expect(bySlug.get(slug)).toBe(category);
    }
  });
});
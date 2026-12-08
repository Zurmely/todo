import { describe, expect, it } from "vitest";

import { relatedTools } from "@/lib/related";
import { getTool } from "@/tools";

describe("relatedTools", () => {
  it("pairs gerador-cpf with validador-cpf", () => {
    const tool = getTool("brasil", "gerador-cpf");
    expect(tool).toBeDefined();
    const related = relatedTools(tool!);
    expect(related[0]?.slug).toBe("validador-cpf");
  });

  it("stays in the same category and omits the current tool", () => {
    const tool = getTool("brasil", "pix-payload-qr");
    expect(tool).toBeDefined();
    const related = relatedTools(tool!, 4);
    expect(related.length).toBeGreaterThan(0);
    expect(related.every((entry) => entry.category === "brasil")).toBe(true);
    expect(related.some((entry) => entry.slug === "pix-payload-qr")).toBe(false);
  });
});

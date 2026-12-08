import { describe, expect, it } from "vitest";

import { analyzeParagraphs } from "@/lib/texto/paragraphs";

describe("analyzeParagraphs", () => {
  it("counts blank-line separated paragraphs", () => {
    const r = analyzeParagraphs("Um dois.\n\nTrês.");
    expect(r.count).toBe(2);
    expect(r.wordsPerParagraph).toEqual([2, 1]);
    expect(r.averageWords).toBe(1.5);
  });

  it("returns zeros for empty text", () => {
    expect(analyzeParagraphs("   ")).toEqual({ count: 0, wordsPerParagraph: [], averageWords: 0 });
  });

  it("single block is one paragraph", () => {
    expect(analyzeParagraphs("alpha beta gamma").count).toBe(1);
  });
});
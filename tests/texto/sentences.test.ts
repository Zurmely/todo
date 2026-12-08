import { describe, expect, it } from "vitest";

import { analyzeSentences } from "@/lib/texto/sentences";

describe("analyzeSentences", () => {
  it("splits on punctuation", () => {
    const r = analyzeSentences("Olá. Tudo bem?");
    expect(r.count).toBe(2);
    expect(r.averageWords).toBeGreaterThan(0);
  });

  it("empty text", () => {
    expect(analyzeSentences("")).toEqual({
      count: 0,
      averageWords: 0,
      averageChars: 0,
      readabilityLabel: "—",
    });
  });

  it("assigns readability bucket", () => {
    const short = analyzeSentences("Sim. Não. Ok.");
    expect(short.readabilityLabel).toContain("curtas");
  });
});
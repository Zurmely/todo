import { describe, expect, it } from "vitest";

import { parsePageRanges } from "@/lib/pdf/ranges";

describe("parsePageRanges", () => {
  it("parses comma and ranges", () => {
    const result = parsePageRanges("1-3,5", 6);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.pages).toEqual([0, 1, 2, 4]);
  });

  it("rejects out of bounds", () => {
    const result = parsePageRanges("8", 3);
    expect(result.ok).toBe(false);
  });
});
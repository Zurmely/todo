import { describe, expect, it } from "vitest";

import { addLineNumbers, removeLineNumbers } from "@/lib/texto/line-numbers";

describe("line-numbers", () => {
  it("adds padded prefixes from 1", () => {
    expect(addLineNumbers("a\nbb")).toBe("1. a\n2. bb");
  });

  it("respects custom start", () => {
    expect(addLineNumbers("x", { start: 10 })).toBe("10. x");
  });

  it("removes numeric prefixes", () => {
    expect(removeLineNumbers("1. hello\n  2) world")).toBe("hello\nworld");
  });

  it("empty input stays empty", () => {
    expect(addLineNumbers("")).toBe("");
    expect(removeLineNumbers("")).toBe("");
  });
});
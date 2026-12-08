import { describe, expect, it } from "vitest";
import { formatPis, generatePis, isValidPis } from "../../src/lib/brasil/pis";

function pisDigit(body10: string): string {
  const weights = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += Number(body10[i]) * weights[i]!;
  }
  const rest = sum % 11;
  const dv = 11 - rest;
  return dv === 10 || dv === 11 ? "0" : String(dv);
}

describe("isValidPis", () => {
  it("accepts a fixture with and without mask", () => {
    const body = "1205825753";
    const raw = body + pisDigit(body);
    expect(isValidPis(raw)).toBe(true);
    expect(isValidPis(formatPis(raw))).toBe(true);
  });

  it("rejects empty, short, and invalid input", () => {
    expect(isValidPis("")).toBe(false);
    expect(isValidPis("123")).toBe(false);
    expect(isValidPis("abcdefghijk")).toBe(false);
  });

  it("rejects repeated digits", () => {
    expect(isValidPis("00000000000")).toBe(false);
  });

  it("rejects a flipped DV", () => {
    const body = "1205825753";
    const dv = pisDigit(body);
    const wrong = dv === "0" ? "1" : "0";
    expect(isValidPis(body + wrong)).toBe(false);
  });
});

describe("generatePis", () => {
  it("returns 11 digits that validate", () => {
    for (let i = 0; i < 20; i++) {
      const value = generatePis();
      expect(value).toMatch(/^\d{11}$/);
      expect(isValidPis(value)).toBe(true);
    }
  });

  it("masks as 000.00000.00-0", () => {
    const value = generatePis({ masked: true });
    expect(value).toMatch(/^\d{3}\.\d{5}\.\d{2}-\d$/);
    expect(isValidPis(value)).toBe(true);
  });
});

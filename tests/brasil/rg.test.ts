import { describe, expect, it } from "vitest";
import { formatRg, generateRg, isValidRg } from "../../src/lib/brasil/rg";

function rgCheckChar(body8: string): string {
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    sum += Number(body8[i]) * (i + 2);
  }
  const dv = 11 - (sum % 11);
  if (dv === 10) return "X";
  if (dv === 11) return "0";
  return String(dv);
}

describe("isValidRg", () => {
  it("accepts a numeric-DV fixture and the same value with mask", () => {
    const body = "24161860";
    const dv = rgCheckChar(body);
    const raw = body + dv;
    expect(isValidRg(raw)).toBe(true);
    expect(isValidRg(formatRg(raw))).toBe(true);
  });

  it("accepts an X check digit when 11 − (sum % 11) is 10", () => {
    expect(rgCheckChar("00000019")).toBe("X");
    expect(isValidRg("00000019X")).toBe(true);
    expect(isValidRg("00000019x")).toBe(true);
    expect(isValidRg("00.000.019-X")).toBe(true);
  });

  it("rejects empty, short, and invalid input", () => {
    expect(isValidRg("")).toBe(false);
    expect(isValidRg("1234567")).toBe(false);
    expect(isValidRg("1234567890")).toBe(false);
    expect(isValidRg("ABCDEFGHI")).toBe(false);
  });

  it("rejects repeated-digit bodies", () => {
    expect(isValidRg("11111111" + rgCheckChar("11111111"))).toBe(false);
  });

  it("rejects a flipped DV", () => {
    const body = "24161860";
    const dv = rgCheckChar(body);
    const wrong = dv === "0" ? "1" : "0";
    expect(isValidRg(body + wrong)).toBe(false);
  });
});

describe("generateRg", () => {
  it("returns 9 characters that validate", () => {
    for (let i = 0; i < 20; i++) {
      const value = generateRg();
      expect(value).toMatch(/^\d{8}[\dX]$/);
      expect(isValidRg(value)).toBe(true);
    }
  });

  it("masks as 00.000.000-X", () => {
    const value = generateRg({ masked: true });
    expect(value).toMatch(/^\d{2}\.\d{3}\.\d{3}-[\dX]$/);
    expect(isValidRg(value)).toBe(true);
  });
});

describe("formatRg", () => {
  it("inserts dots and the DV dash", () => {
    expect(formatRg("241618605")).toMatch(/^\d{2}\.\d{3}\.\d{3}-\d$/);
  });
});

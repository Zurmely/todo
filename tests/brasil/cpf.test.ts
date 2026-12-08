import { describe, expect, it } from "vitest";
import { formatCpf, generateCpf, isValidCpf } from "../../src/lib/brasil/cpf";

describe("isValidCpf", () => {
  it("accepts a known checksum-valid CPF with and without mask", () => {
    expect(isValidCpf("52998224725")).toBe(true);
    expect(isValidCpf("529.982.247-25")).toBe(true);
  });

  it("rejects empty, short, and non-digit input", () => {
    expect(isValidCpf("")).toBe(false);
    expect(isValidCpf("5299822472")).toBe(false);
    expect(isValidCpf("529982247251")).toBe(false);
    expect(isValidCpf("abcdefghijk")).toBe(false);
  });

  it("rejects all-same-digit sequences", () => {
    for (let d = 0; d <= 9; d++) {
      expect(isValidCpf(String(d).repeat(11))).toBe(false);
    }
  });

  it("rejects a CPF with a flipped check digit", () => {
    expect(isValidCpf("52998224724")).toBe(false);
    expect(isValidCpf("52998224715")).toBe(false);
  });
});

describe("generateCpf", () => {
  it("returns 11 digits that validate", () => {
    for (let i = 0; i < 20; i++) {
      const value = generateCpf();
      expect(value).toMatch(/^\d{11}$/);
      expect(isValidCpf(value)).toBe(true);
    }
  });

  it("masks as 000.000.000-00", () => {
    const value = generateCpf({ masked: true });
    expect(value).toMatch(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/);
    expect(isValidCpf(value)).toBe(true);
  });

  it("places the fiscal region on the 9th digit", () => {
    const value = generateCpf({ region: 8 });
    expect(value[8]).toBe("8");
    expect(isValidCpf(value)).toBe(true);
  });

  it("throws on an out-of-range region", () => {
    expect(() => generateCpf({ region: 10 })).toThrow(RangeError);
  });
});

describe("formatCpf", () => {
  it("inserts the standard mask", () => {
    expect(formatCpf("52998224725")).toBe("529.982.247-25");
  });
});

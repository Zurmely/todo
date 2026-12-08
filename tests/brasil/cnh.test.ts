import { describe, expect, it } from "vitest";
import { formatCnh, generateCnh, isValidCnh } from "../../src/lib/brasil/cnh";

describe("isValidCnh", () => {
  it("accepts a known checksum-valid CNH", () => {
    expect(isValidCnh("02650306461")).toBe(true);
  });

  it("rejects empty, short, and non-digit input", () => {
    expect(isValidCnh("")).toBe(false);
    expect(isValidCnh("0265030646")).toBe(false);
    expect(isValidCnh("026503064611")).toBe(false);
    expect(isValidCnh("not-a-cnh!!")).toBe(false);
  });

  it("rejects all-same-digit sequences", () => {
    expect(isValidCnh("00000000000")).toBe(false);
    expect(isValidCnh("11111111111")).toBe(false);
  });

  it("rejects a CNH with a flipped check digit", () => {
    expect(isValidCnh("02650306460")).toBe(false);
  });
});

describe("generateCnh", () => {
  it("returns 11 digits that validate", () => {
    for (let i = 0; i < 40; i++) {
      const value = generateCnh();
      expect(value).toMatch(/^\d{11}$/);
      expect(isValidCnh(value)).toBe(true);
    }
  });

  it("strips masking the same as formatCnh", () => {
    const value = generateCnh({ masked: true });
    expect(value).toMatch(/^\d{11}$/);
    expect(formatCnh(value)).toBe(value);
    expect(isValidCnh(value)).toBe(true);
  });
});

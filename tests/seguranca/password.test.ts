import { describe, expect, it } from "vitest";

import { buildCharset, estimateEntropyBits, generatePassword } from "@/lib/seguranca/password";

describe("password generator", () => {
  it("builds charset from options", () => {
    expect(buildCharset({ length: 8, lowercase: true, uppercase: false, numbers: false, symbols: false })).toBe(
      "abcdefghijklmnopqrstuvwxyz",
    );
  });

  it("generates password of requested length", () => {
    const pwd = generatePassword({
      length: 12,
      lowercase: true,
      uppercase: true,
      numbers: false,
      symbols: false,
    });
    expect(pwd).toHaveLength(12);
  });

  it("estimates entropy", () => {
    const bits = estimateEntropyBits({
      length: 10,
      lowercase: true,
      uppercase: true,
      numbers: true,
      symbols: false,
    });
    expect(bits).toBeGreaterThan(50);
  });
});
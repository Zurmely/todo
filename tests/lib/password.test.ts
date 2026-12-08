import { describe, expect, it } from "vitest";

import {
  generatePassphrase,
  generatePassword,
  generatePin,
  generateSecretKey,
  estimateEntropyBits,
} from "@/lib/seguranca/password";

describe("password generator lib", () => {
  it("generates password with requested length and charset", () => {
    const pwd = generatePassword({
      length: 16,
      lowercase: true,
      uppercase: false,
      numbers: true,
      symbols: false,
      excludeSimilar: true,
    });
    expect(pwd).toHaveLength(16);
    expect(pwd).toMatch(/^[a-z0-9]+$/);
  });

  it("rejects empty charset", () => {
    expect(() =>
      generatePassword({
        length: 8,
        lowercase: false,
        uppercase: false,
        numbers: false,
        symbols: false,
        excludeSimilar: false,
      }),
    ).toThrow();
  });

  it("generates passphrase with separators", () => {
    const phrase = generatePassphrase({
      wordCount: 4,
      separator: "-",
      capitalize: false,
    });
    expect(phrase.split("-")).toHaveLength(4);
  });

  it("generates pin and secret key", () => {
    expect(generatePin(6)).toHaveLength(6);
    expect(generateSecretKey({ bits: 256, format: "hex" })).toHaveLength(64);
  });

  it("computes entropy", () => {
    const bits = estimateEntropyBits({
      length: 12,
      lowercase: true,
      uppercase: true,
      numbers: true,
      symbols: false,
      excludeSimilar: false,
    });
    expect(bits).toBeGreaterThan(50);
  });
});
import { describe, expect, it } from "vitest";
import {
  formatRenavam,
  generateRenavam,
  isValidRenavam,
  normalizeRenavam,
  renavamCheckDigit,
} from "../../src/lib/brasil/renavam";

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe("renavamCheckDigit", () => {
  it("calcula o DV conhecido da base 1234567890 como 0", () => {
    expect(renavamCheckDigit("1234567890")).toBe("0");
  });

  it("calcula DVs de fixtures públicas", () => {
    expect(renavamCheckDigit("5408830787")).toBe("4");
    expect(renavamCheckDigit("7733887260")).toBe("2");
  });
});

describe("isValidRenavam", () => {
  it("aceita RENAVAM de 11 dígitos com DV correto", () => {
    expect(isValidRenavam("12345678900")).toBe(true);
    expect(isValidRenavam("54088307874")).toBe(true);
    expect(isValidRenavam("77338872602")).toBe(true);
    expect(isValidRenavam("5408830787-4")).toBe(true);
  });

  it("aceita 9 dígitos com padding à esquerda", () => {
    expect(normalizeRenavam("000000019")).toBe("00000000019");
    expect(isValidRenavam("00000000019")).toBe(true);
    expect(isValidRenavam("000000019")).toBe(true);
  });

  it("rejeita vazio, tamanho inválido, DV errado e todos iguais", () => {
    expect(isValidRenavam("")).toBe(false);
    expect(isValidRenavam("   ")).toBe(false);
    expect(isValidRenavam("123")).toBe(false);
    expect(isValidRenavam("12345678909")).toBe(false);
    expect(isValidRenavam("00000000000")).toBe(false);
    expect(isValidRenavam("11111111111")).toBe(false);
    expect(isValidRenavam("abcdefghijk")).toBe(false);
  });
});

describe("formatRenavam / generateRenavam", () => {
  it("formata como ##########-#", () => {
    expect(formatRenavam("12345678900")).toBe("12345678900".slice(0, 10) + "-0");
    expect(formatRenavam("12345678900")).toBe("1234567890-0");
  });

  it("gera valores que passam no validador, com e sem máscara", () => {
    const rng = mulberry32(2026);
    for (let i = 0; i < 50; i += 1) {
      const raw = generateRenavam({ rng });
      const masked = generateRenavam({ rng, masked: true });
      expect(raw).toMatch(/^\d{11}$/);
      expect(isValidRenavam(raw)).toBe(true);
      expect(masked).toMatch(/^\d{10}-\d$/);
      expect(isValidRenavam(masked)).toBe(true);
    }
  });
});

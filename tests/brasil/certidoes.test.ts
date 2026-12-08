import { describe, expect, it } from "vitest";
import {
  certidaoTipo,
  formatCertidao,
  generateCertidao,
  isValidCertidao,
} from "../../src/lib/brasil/certidoes";

describe("isValidCertidao", () => {
  it("accepts a generated 32-digit number with and without mask", () => {
    const raw = generateCertidao({ tipo: "nascimento", year: 2012 });
    expect(raw).toMatch(/^\d{32}$/);
    expect(isValidCertidao(raw)).toBe(true);
    expect(isValidCertidao(formatCertidao(raw))).toBe(true);
  });

  it("rejects empty, short, and invalid tipo", () => {
    expect(isValidCertidao("")).toBe(false);
    expect(isValidCertidao("1".repeat(31))).toBe(false);
    const raw = generateCertidao({ tipo: "casamento" });
    const brokenTipo = raw.slice(0, 14) + "9" + raw.slice(15);
    expect(isValidCertidao(brokenTipo)).toBe(false);
  });

  it("rejects a flipped DV so the number is no longer ≡ 1 (mod 97)", () => {
    const raw = generateCertidao({ tipo: "obito" });
    const last = raw[31] === "0" ? "1" : "0";
    expect(isValidCertidao(raw.slice(0, 31) + last)).toBe(false);
  });
});

describe("generateCertidao", () => {
  it("returns checksum-valid numbers for each tipo", () => {
    for (const tipo of ["nascimento", "casamento", "obito"] as const) {
      const value = generateCertidao({ tipo, year: 2020 });
      expect(isValidCertidao(value)).toBe(true);
      expect(certidaoTipo(value)).toBe(tipo);
      expect(value.slice(6, 10)).toBe("0155");
      expect(value.slice(10, 14)).toBe("2020");
    }
  });

  it("masks the CNJ 32-digit layout", () => {
    const value = generateCertidao({ masked: true, tipo: "nascimento" });
    expect(value).toMatch(
      /^\d{6} \d{2} \d{2} \d{4} \d \d{5} \d{3} \d{7} \d{2}$/,
    );
    expect(isValidCertidao(value)).toBe(true);
  });
});

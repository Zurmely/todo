import { describe, expect, it } from "vitest";
import {
  computeCnpjCheckDigits,
  formatCnpj,
  generateCnpj,
  isAlphanumericCnpj,
  isValidCnpj,
  stripCnpj,
} from "../../src/lib/brasil/cnpj";

describe("cnpj", () => {
  it("valida CNPJ numérico conhecido e rejeita DV errado", () => {
    expect(isValidCnpj("11.222.333/0001-81")).toBe(true);
    expect(isValidCnpj("11222333000181")).toBe(true);
    expect(isValidCnpj("11.222.333/0001-82")).toBe(false);
  });

  it("valida o exemplo alfanumérico da RFB (12.ABC.345/01DE-35)", () => {
    expect(computeCnpjCheckDigits("12ABC34501DE")).toBe("35");
    expect(isValidCnpj("12.ABC.345/01DE-35")).toBe(true);
    expect(isValidCnpj("12abc34501de35")).toBe(true);
    expect(isAlphanumericCnpj("12ABC34501DE35")).toBe(true);
    expect(isAlphanumericCnpj("11222333000181")).toBe(false);
  });

  it("rejeita vazio, lixo, tamanho errado e repetidos", () => {
    expect(isValidCnpj("")).toBe(false);
    expect(isValidCnpj("   ")).toBe(false);
    expect(isValidCnpj("abc")).toBe(false);
    expect(isValidCnpj("123")).toBe(false);
    expect(isValidCnpj("00.000.000/0000-00")).toBe(false);
    expect(isValidCnpj("11.111.111/1111-11")).toBe(false);
  });

  it("gera numérico e alfanumérico com DV válido e máscara AA.AAA.AAA/AAAA-DV", () => {
    for (let i = 0; i < 20; i++) {
      const numeric = generateCnpj({ masked: true });
      expect(numeric).toMatch(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/);
      expect(isValidCnpj(numeric)).toBe(true);
      expect(isAlphanumericCnpj(numeric)).toBe(false);

      const alpha = generateCnpj({ alphanumeric: true, masked: true });
      expect(alpha).toMatch(/^[0-9A-Z]{2}\.[0-9A-Z]{3}\.[0-9A-Z]{3}\/[0-9A-Z]{4}-\d{2}$/);
      expect(isValidCnpj(alpha)).toBe(true);
      expect(isAlphanumericCnpj(alpha)).toBe(true);
    }
  });

  it("formata e remove pontuação", () => {
    expect(stripCnpj("11.222.333/0001-81")).toBe("11222333000181");
    expect(formatCnpj("11222333000181")).toBe("11.222.333/0001-81");
    expect(formatCnpj("12ABC34501DE35")).toBe("12.ABC.345/01DE-35");
  });
});

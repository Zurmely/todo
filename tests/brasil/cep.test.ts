import { describe, expect, it } from "vitest";
import {
  CEP_FALLBACK_MESSAGE,
  cepForGenerator,
  formatCep,
  isValidCepFormat,
  lookupCep,
} from "../../src/lib/brasil/cep";

describe("consulta CEP (mock + formatação)", () => {
  it("masks and validates 8 digits", () => {
    expect(formatCep("01310100")).toBe("01310-100");
    expect(formatCep("01310-100")).toBe("01310-100");
    expect(isValidCepFormat("01310-100")).toBe(true);
    expect(isValidCepFormat("1310")).toBe(false);
    expect(isValidCepFormat("")).toBe(false);
  });

  it("looks up a static fixture without network", () => {
    const found = lookupCep("01310-100");
    expect(found.found).toBe(true);
    if (found.found) {
      expect(found.address.localidade).toBe("São Paulo");
      expect(found.address.uf).toBe("SP");
      expect(found.address.logradouro).toMatch(/Paulista/i);
      expect(found.address.cepMascarado).toBe("01310-100");
    }
  });

  it("falls back to 'informe logradouro' for unknown well-formed CEPs", () => {
    const miss = lookupCep("99999-999");
    expect(miss.found).toBe(false);
    if (!miss.found) expect(miss.message).toBe(CEP_FALLBACK_MESSAGE);
  });

  it("exposes formatted CEP for person/company generators", () => {
    const { cepMascarado, address } = cepForGenerator("01001000");
    expect(cepMascarado).toBe("01001-000");
    expect(address?.logradouro).toMatch(/Sé/i);
  });
});

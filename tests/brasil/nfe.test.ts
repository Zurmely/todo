import { describe, expect, it } from "vitest";
import { buildNfeChave, validateNfeChave } from "../../src/lib/brasil/nfe";

describe("validador de chave NF-e", () => {
  const chave = buildNfeChave({
    uf: "35",
    aamm: "2601",
    cnpj: "00000000000191",
    modelo: "55",
    serie: "1",
    numero: "123",
    tipoEmissao: "1",
    codigoNumerico: "12345678",
  });

  it("builds a 44-digit key with módulo 11 DV and parses fields", () => {
    expect(chave).toHaveLength(44);
    const result = validateNfeChave(chave);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.campos.uf).toBe("35");
    expect(result.campos.ufNome).toBe("São Paulo");
    expect(result.campos.aamm).toBe("2601");
    expect(result.campos.cnpj).toBe("00000000000191");
    expect(result.campos.cnpjMascarado).toBe("00.000.000/0001-91");
    expect(result.campos.modelo).toBe("55");
    expect(result.campos.modeloNome).toBe("NF-e");
    expect(result.campos.serie).toBe("001");
    expect(result.campos.numero).toBe("123");
    expect(result.campos.tipoEmissao).toBe("1");
    expect(result.campos.codigoNumerico).toBe("12345678");
    expect(result.chaveMascarada.split(" ")).toHaveLength(11);
  });

  it("accepts grouped input and NFC-e model 65", () => {
    const nfce = buildNfeChave({
      uf: "33",
      aamm: "2512",
      cnpj: "11222333000181",
      modelo: "65",
      serie: "21",
      numero: "9",
      tipoEmissao: "1",
      codigoNumerico: "87654321",
    });
    const grouped = nfce.match(/.{1,4}/g)!.join(" ");
    const result = validateNfeChave(grouped);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.campos.modeloNome).toBe("NFC-e");
  });

  it("returns specific errors for length, non-digit and DV", () => {
    expect(validateNfeChave("123")).toMatchObject({ ok: false, error: "tamanho" });
    expect(validateNfeChave("ABCD".repeat(11))).toMatchObject({
      ok: false,
      error: "nao-digito",
    });
    const badDv = `${chave.slice(0, 43)}${(Number(chave[43]) + 1) % 10}`;
    const dvResult = validateNfeChave(badDv);
    expect(dvResult.ok).toBe(false);
    if (!dvResult.ok) expect(dvResult.error).toBe("dv");
    const badUf = `00${chave.slice(2)}`;
    expect(validateNfeChave(badUf)).toMatchObject({ ok: false, error: "uf" });
  });
});

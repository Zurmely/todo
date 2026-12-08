import { describe, expect, it } from "vitest";
import { formatIe, generateIe, isValidIe, UFS, type Uf } from "../../src/lib/brasil/ie";

const FIXTURES: Record<Uf, string> = {
  AC: "01.004.823/001-12",
  AL: "240000048",
  AM: "111111110",
  AP: "030123459",
  BA: "123456-63",
  CE: "06000001-5",
  DF: "07300001001-09",
  ES: "999999990",
  GO: "10.987.654-7",
  MA: "120000385",
  MG: "062.307.904/0081",
  MS: "280000006",
  MT: "0013000001-9",
  PA: "15999999-5",
  PB: "06000001-5",
  PE: "032141840",
  PI: "012345679",
  PR: "123.45678-50",
  RJ: "11111114",
  RN: "20.040.040-1",
  RO: "0000000062521-3",
  RR: "24006153-6",
  RS: "224/3658792",
  SC: "251.040.852",
  SE: "27123456-3",
  SP: "110.042.490.114",
  TO: "29010227836",
};

describe("inscrição estadual", () => {
  it("valida exemplos SINTEGRA / roteiros por UF", () => {
    for (const uf of UFS) {
      expect(isValidIe(uf, FIXTURES[uf]), uf).toBe(true);
    }
  });

  it("aceita formatos alternativos documentados", () => {
    expect(isValidIe("BA", "612345-57")).toBe(true);
    expect(isValidIe("BA", "100000306")).toBe(true);
    expect(isValidIe("RN", "20.0.040.040-0")).toBe(true);
    expect(isValidIe("RO", "101625213")).toBe(true);
    expect(isValidIe("PE", "18100100000049")).toBe(true);
    expect(isValidIe("SP", "P011004243002")).toBe(true);
  });

  it("rejeita vazio, zeros, lixo e DV trocado", () => {
    for (const uf of UFS) {
      expect(isValidIe(uf, "")).toBe(false);
      expect(isValidIe(uf, "00000000")).toBe(false);
      expect(isValidIe(uf, "Minas Gerais")).toBe(false);
      const digits = FIXTURES[uf].replace(/\D/g, "");
      const last = Number(digits.at(-1));
      const broken = digits.slice(0, -1) + String((last + 1) % 10);
      expect(isValidIe(uf, broken), `${uf} dv`).toBe(false);
    }
  });

  it("aceita ISENTO em qualquer UF", () => {
    expect(isValidIe("SP", "ISENTO")).toBe(true);
    expect(isValidIe("mg", "isento")).toBe(true);
  });

  it("gera IE válida (com e sem máscara) para as 27 UFs", () => {
    for (const uf of UFS) {
      const raw = generateIe(uf);
      expect(isValidIe(uf, raw), `${uf} raw`).toBe(true);
      const masked = generateIe(uf, { masked: true });
      expect(isValidIe(uf, masked), `${uf} masked`).toBe(true);
      expect(formatIe(uf, raw).length).toBeGreaterThan(0);
    }
  });

  it("rejeita UF inexistente na geração", () => {
    expect(() => generateIe("XX")).toThrow(/UF desconhecida/);
  });
});

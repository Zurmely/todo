import { describe, expect, it } from "vitest";
import * as brasil from "../../src/lib/brasil";

describe("src/lib/brasil", () => {
  it("exporta as seis calculadoras P0 e as tabelas 2026", () => {
    expect(typeof brasil.calcularFerias).toBe("function");
    expect(typeof brasil.calcularRescisao).toBe("function");
    expect(typeof brasil.calcularClt).toBe("function");
    expect(typeof brasil.projetarFgts).toBe("function");
    expect(typeof brasil.calcularSalarioLiquido).toBe("function");
    expect(typeof brasil.calcularSimplesNacional).toBe("function");
    expect(brasil.ANO_TABELA).toBe(2026);
    expect(brasil.TABELA_INSS_2026.fonte).toMatch(/MPS\/MF/);
    expect(brasil.TABELA_IRRF_2026.fonte).toMatch(/15\.270/);
    expect(brasil.TABELA_FGTS_2026.aliquota).toBe(0.08);
  });
});

import { describe, expect, it } from "vitest";
import { calcularSimplesNacional } from "../../src/lib/brasil/simples-nacional";
import { TABELA_SIMPLES_2026 } from "../../src/lib/brasil/tabelas";

describe("calcularSimplesNacional", () => {
  it("expõe anexos I–V da LC 123 vigentes em 2026", () => {
    expect(TABELA_SIMPLES_2026.ano).toBe(2026);
    expect(TABELA_SIMPLES_2026.anexos.I[0]?.aliquota).toBe(0.04);
    expect(TABELA_SIMPLES_2026.anexos.V[0]?.aliquota).toBe(0.155);
    expect(TABELA_SIMPLES_2026.anexos.II[4]?.parcelaDeduzir).toBe(85500);
  });

  it("usa alíquota nominal na 1ª faixa", () => {
    const result = calcularSimplesNacional({
      anexo: "I",
      rbt12: 180_000,
      receitaMes: 15_000,
    });
    expect(result.anoVigencia).toBe(2026);
    expect(result.faixa).toBe(1);
    expect(result.aliquotaNominal).toBe(0.04);
    expect(result.parcelaDeduzir).toBe(0);
    expect(result.aliquotaEfetiva).toBe(0.04);
    expect(result.das).toBe(600);
  });

  it("calcula alíquota efetiva com parcela a deduzir", () => {
    const result = calcularSimplesNacional({
      anexo: "I",
      rbt12: 200_000,
      receitaMes: 20_000,
    });
    expect(result.faixa).toBe(2);
    expect(result.aliquotaNominal).toBe(0.073);
    expect(result.parcelaDeduzir).toBe(5940);
    expect(result.aliquotaEfetiva).toBeCloseTo(0.0433, 4);
    expect(result.das).toBe(866);
  });

  it("migra Anexo V para III quando o Fator R é ≥ 28%", () => {
    const result = calcularSimplesNacional({
      anexo: "V",
      rbt12: 200_000,
      receitaMes: 10_000,
      folha12: 60_000,
    });
    expect(result.fatorR).toBe(0.3);
    expect(result.anexoAplicado).toBe("III");
    expect(result.aliquotaNominal).toBe(0.112);
  });

  it("mantém Anexo V com Fator R baixo e RBT12 zero usa a 1ª faixa", () => {
    const baixo = calcularSimplesNacional({
      anexo: "V",
      rbt12: 200_000,
      receitaMes: 10_000,
      folha12: 10_000,
    });
    expect(baixo.anexoAplicado).toBe("V");
    const inicio = calcularSimplesNacional({
      anexo: "III",
      rbt12: 0,
      receitaMes: 8000,
    });
    expect(inicio.faixa).toBe(1);
    expect(inicio.aliquotaEfetiva).toBe(0.06);
    expect(inicio.das).toBe(480);
  });

  it("rejeita RBT12 acima do teto e anexo inválido", () => {
    expect(() =>
      calcularSimplesNacional({ anexo: "I", rbt12: 4_800_000.01, receitaMes: 1 }),
    ).toThrow("RBT12 acima do limite");
    expect(() =>
      calcularSimplesNacional({
        anexo: "Z" as "I",
        rbt12: 1000,
        receitaMes: 100,
      }),
    ).toThrow("Anexo inválido");
    expect(() =>
      calcularSimplesNacional({ anexo: "I", rbt12: -1, receitaMes: 0 }),
    ).toThrow("RBT12 inválido.");
  });
});

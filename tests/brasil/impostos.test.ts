import { describe, expect, it } from "vitest";
import { calcularInss, calcularIrrf } from "../../src/lib/brasil/impostos";
import { TABELA_INSS_2026, TABELA_IRRF_2026 } from "../../src/lib/brasil/tabelas";

describe("calcularInss (tabela 2026)", () => {
  it("usa as faixas da Portaria MPS/MF 13/2026", () => {
    expect(TABELA_INSS_2026.ano).toBe(2026);
    expect(TABELA_INSS_2026.salarioMinimo).toBe(1621);
    expect(TABELA_INSS_2026.teto).toBe(8475.55);
    expect(TABELA_INSS_2026.faixas.map((f) => f.aliquota)).toEqual([0.075, 0.09, 0.12, 0.14]);
  });

  it("desconta 7,5% no salário mínimo", () => {
    expect(calcularInss(1621).desconto).toBe(121.58);
  });

  it("aplica alíquotas progressivas nos exemplos publicados", () => {
    expect(calcularInss(2000).desconto).toBe(155.69);
    expect(calcularInss(3000).desconto).toBe(248.6);
    expect(calcularInss(5000).desconto).toBe(501.51);
  });

  it("para no teto com desconto máximo de R$ 988,09", () => {
    const teto = calcularInss(8475.55);
    expect(teto.desconto).toBe(988.09);
    expect(teto.atingiuTeto).toBe(false);
    expect(calcularInss(15_000).desconto).toBe(988.09);
    expect(calcularInss(15_000).atingiuTeto).toBe(true);
  });

  it("rejeita salário negativo ou não numérico", () => {
    expect(() => calcularInss(-1)).toThrow("Salário de contribuição inválido.");
    expect(() => calcularInss(Number.NaN)).toThrow("Salário de contribuição inválido.");
  });
});

describe("calcularIrrf (tabela 2026)", () => {
  it("usa a tabela progressiva e a redução da Lei 15.270/2025", () => {
    expect(TABELA_IRRF_2026.ano).toBe(2026);
    expect(TABELA_IRRF_2026.deducaoDependente).toBe(189.59);
    expect(TABELA_IRRF_2026.descontoSimplificado).toBe(607.2);
    expect(TABELA_IRRF_2026.reducao.ateIsento).toBe(5000);
  });

  it("zera o IRRF para rendimento de R$ 5.000,00", () => {
    const inss = calcularInss(5000).desconto;
    const irrf = calcularIrrf({ rendimentoTributavel: 5000, inss });
    expect(irrf.impostoAntesReducao).toBe(312.89);
    expect(irrf.imposto).toBe(0);
    expect(irrf.usouDescontoSimplificado).toBe(true);
  });

  it("não reduz imposto acima de R$ 7.350,00", () => {
    const rendimento = 8000;
    const inss = calcularInss(rendimento).desconto;
    const irrf = calcularIrrf({ rendimentoTributavel: rendimento, inss });
    expect(irrf.reducaoLei15270).toBe(0);
    expect(irrf.imposto).toBeGreaterThan(0);
  });

  it("deduz dependentes na apuração legal", () => {
    const sem = calcularIrrf({
      rendimentoTributavel: 10_000,
      inss: 988.09,
      dependentes: 0,
      descontoSimplificado: false,
    });
    const com = calcularIrrf({
      rendimentoTributavel: 10_000,
      inss: 988.09,
      dependentes: 2,
      descontoSimplificado: false,
    });
    expect(com.base).toBeLessThan(sem.base);
    expect(com.imposto).toBeLessThanOrEqual(sem.imposto);
  });

  it("rejeita rendimento vazio/inválido", () => {
    expect(() => calcularIrrf({ rendimentoTributavel: -10 })).toThrow();
    expect(() => calcularIrrf({ rendimentoTributavel: 1000, dependentes: 1.5 })).toThrow(
      "Dependentes inválido.",
    );
  });
});

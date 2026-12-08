import { describe, expect, it } from "vitest";
import {
  depositoMensalFgts,
  multaRescisoriaFgts,
  projetarFgts,
  saqueAniversarioFgts,
} from "../../src/lib/brasil/fgts";
import { TABELA_FGTS_2026 } from "../../src/lib/brasil/tabelas";

describe("calculadora FGTS", () => {
  it("deposita 8% e 2% para aprendiz", () => {
    expect(TABELA_FGTS_2026.aliquota).toBe(0.08);
    expect(TABELA_FGTS_2026.multaSemJustaCausa).toBe(0.4);
    expect(TABELA_FGTS_2026.multaAcordo).toBe(0.2);
    expect(depositoMensalFgts(3000)).toBe(240);
    expect(depositoMensalFgts(3000, true)).toBe(60);
  });

  it("aplica multa de 40% e 20%", () => {
    expect(multaRescisoriaFgts(10_000, "sem-justa-causa")).toBe(4000);
    expect(multaRescisoriaFgts(10_000, "acordo")).toBe(2000);
  });

  it("estima saque-aniversário pelas faixas da Lei 8.036", () => {
    expect(saqueAniversarioFgts(400)).toBe(200);
    expect(saqueAniversarioFgts(800)).toBe(370);
    expect(saqueAniversarioFgts(3000)).toBe(1050);
    expect(saqueAniversarioFgts(25_000)).toBe(4150);
  });

  it("projeta saldo com juros de 3% a.a. e TR padrão 0", () => {
    const semJuros = projetarFgts({
      salario: 1000,
      meses: 12,
      jurosAnuais: 0,
      trMensal: 0,
    });
    expect(semJuros.depositoMensal).toBe(80);
    expect(semJuros.depositos).toBe(960);
    expect(semJuros.saldo).toBe(960);
    expect(semJuros.rendimento).toBe(0);

    const comJuros = projetarFgts({ salario: 1000, meses: 12 });
    expect(comJuros.saldo).toBeGreaterThan(semJuros.saldo);
    expect(comJuros.aliquotaMulta).toBe(0.4);
  });

  it("rejeita salário e meses inválidos", () => {
    expect(() => projetarFgts({ salario: -1 })).toThrow("Salário inválido.");
    expect(() => projetarFgts({ salario: 1000, meses: 1.5 })).toThrow("Meses inválidos.");
    expect(() => depositoMensalFgts(Number.NaN)).toThrow();
  });
});

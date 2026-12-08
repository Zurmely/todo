import { describe, expect, it } from "vitest";
import { calcularRescisao } from "../../src/lib/brasil/rescisao";

describe("calcularRescisao", () => {
  const base = {
    salario: 3000,
    dataAdmissao: "2026-01-05",
    dataDemissao: "2026-06-20",
  };

  it("dispensa sem justa causa: saldo, aviso, 13º, férias, multa 40%", () => {
    const result = calcularRescisao({
      ...base,
      motivo: "dispensa-sem-justa-causa",
      avisoPrevio: "indenizado",
    });
    expect(result.saldoSalario).toBe(2000);
    expect(result.diasAviso).toBe(30);
    expect(result.avisoIndenizado).toBe(3000);
    expect(result.avosDecimo).toBe(7);
    expect(result.decimoTerceiro).toBe(1750);
    expect(result.avosFerias).toBe(7);
    expect(result.feriasProporcionais).toBe(1750);
    expect(result.tercoFeriasProporcionais).toBeCloseTo(583.33, 2);
    expect(result.aliquotaMultaFgts).toBe(0.4);
    expect(result.multaFgts).toBeGreaterThan(0);
    expect(result.saqueFgts).toBeGreaterThan(0);
  });

  it("pedido de demissão desconta aviso não trabalhado e não tem multa", () => {
    const result = calcularRescisao({
      ...base,
      motivo: "pedido-demissao",
    });
    expect(result.descontoAviso).toBe(3000);
    expect(result.multaFgts).toBe(0);
    expect(result.saqueFgts).toBe(0);
    expect(result.decimoTerceiro).toBeGreaterThan(0);
  });

  it("justa causa paga só saldo e férias vencidas", () => {
    const result = calcularRescisao({
      ...base,
      motivo: "justa-causa",
      feriasVencidas: 1,
    });
    expect(result.saldoSalario).toBe(2000);
    expect(result.avisoIndenizado).toBe(0);
    expect(result.decimoTerceiro).toBe(0);
    expect(result.feriasProporcionais).toBe(0);
    expect(result.feriasVencidas).toBe(3000);
    expect(result.tercoFeriasVencidas).toBe(1000);
    expect(result.multaFgts).toBe(0);
  });

  it("acordo 484-A usa multa de 20% e metade do aviso", () => {
    const result = calcularRescisao({
      ...base,
      motivo: "acordo",
      avisoPrevio: "indenizado",
      saldoFgts: 10_000,
    });
    expect(result.aliquotaMultaFgts).toBe(0.2);
    expect(result.multaFgts).toBe(2000);
    expect(result.avisoIndenizado).toBe(1500);
    expect(result.saqueFgts).toBe(8000);
  });

  it("rejeita datas invertidas e salário inválido", () => {
    expect(() =>
      calcularRescisao({
        salario: 2000,
        dataAdmissao: "2026-06-01",
        dataDemissao: "2026-01-01",
        motivo: "dispensa-sem-justa-causa",
      }),
    ).toThrow("Data de demissão anterior à admissão.");
    expect(() =>
      calcularRescisao({
        salario: -1,
        dataAdmissao: "2026-01-01",
        dataDemissao: "2026-02-01",
        motivo: "dispensa-sem-justa-causa",
      }),
    ).toThrow("Salário inválido.");
    expect(() =>
      calcularRescisao({
        salario: 2000,
        dataAdmissao: "01/01/2026",
        dataDemissao: "2026-02-01",
        motivo: "dispensa-sem-justa-causa",
      }),
    ).toThrow("Data inválida");
  });
});

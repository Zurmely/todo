import { describe, expect, it } from "vitest";
import { calcularInss } from "../../src/lib/brasil/impostos";
import { calcularSalarioLiquido } from "../../src/lib/brasil/salario-liquido";

describe("calcularSalarioLiquido", () => {
  it("detalha bruto, INSS, IRRF e líquido com tabelas 2026", () => {
    const result = calcularSalarioLiquido({ salarioBruto: 5000, dependentes: 0 });
    expect(result.anoTabela).toBe(2026);
    expect(result.bruto).toBe(5000);
    expect(result.inss).toBe(calcularInss(5000).desconto);
    expect(result.irrf).toBe(0);
    expect(result.liquido).toBe(5000 - result.inss);
    expect(result.linhas.map((l) => l.descricao)).toEqual([
      "Salário bruto",
      "INSS",
      "IRRF",
      "Salário líquido",
    ]);
    expect(result.resumoTexto).toMatch(/Salário líquido/);
    expect(result.resumoTexto).toMatch(/não é aconselhamento/i);
  });

  it("desconta vale-transporte de 6% e pensão", () => {
    const result = calcularSalarioLiquido({
      salarioBruto: 3000,
      valeTransporte: true,
      pensaoAlimenticia: 200,
      outrosDescontos: 50,
      outrosProventos: 100,
    });
    expect(result.valeTransporte).toBe(180);
    expect(result.pensaoAlimenticia).toBe(200);
    expect(result.outrosDescontos).toBe(50);
    expect(result.outrosProventos).toBe(100);
    expect(result.bruto).toBe(3100);
    expect(result.liquido).toBe(
      result.bruto - result.inss - result.irrf - 180 - 200 - 50,
    );
  });

  it("aceita vale-transporte em valor absoluto", () => {
    const result = calcularSalarioLiquido({
      salarioBruto: 3000,
      valeTransporte: 90,
    });
    expect(result.valeTransporte).toBe(90);
  });

  it("rejeita salário vazio ou dependentes fracionados", () => {
    expect(() => calcularSalarioLiquido({ salarioBruto: 0 })).toThrow("Salário bruto inválido.");
    expect(() => calcularSalarioLiquido({ salarioBruto: 2000, dependentes: 0.5 })).toThrow(
      "Dependentes inválido.",
    );
  });
});

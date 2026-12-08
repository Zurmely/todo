import { describe, expect, it } from "vitest";
import { calcularFerias } from "../../src/lib/brasil/ferias";
import { calcularInss } from "../../src/lib/brasil/impostos";

describe("calcularFerias", () => {
  it("calcula 30 dias + 1/3 com INSS/IRRF da tabela 2026", () => {
    const result = calcularFerias({ salario: 3000, diasFerias: 30 });
    expect(result.valorFerias).toBe(3000);
    expect(result.tercoConstitucional).toBe(1000);
    expect(result.abonoPecuniario).toBe(0);
    expect(result.baseInss).toBe(4000);
    expect(result.inss).toBe(calcularInss(4000).desconto);
    expect(result.liquido).toBe(result.bruto - result.inss - result.irrf);
    expect(result.disclaimer).toMatch(/não é aconselhamento/i);
  });

  it("vende 1/3 como abono pecuniário isento de INSS", () => {
    const result = calcularFerias({ salario: 3000, diasFerias: 30, abonoPecuniario: true });
    expect(result.diasFerias).toBe(20);
    expect(result.diasAbono).toBe(10);
    expect(result.valorFerias).toBe(2000);
    expect(result.tercoConstitucional).toBeCloseTo(666.67, 2);
    expect(result.abonoPecuniario).toBe(1000);
    expect(result.tercoAbono).toBeCloseTo(333.33, 2);
    expect(result.baseInss).toBe(result.valorFerias + result.tercoConstitucional);
    expect(result.inss).toBe(calcularInss(result.baseInss).desconto);
  });

  it("adia 50% do 13º em competência separada", () => {
    const result = calcularFerias({
      salario: 3000,
      adiantarDecimoTerceiro: true,
    });
    expect(result.decimoTerceiroAdiantado).toBe(1500);
    expect(result.inssDecimo).toBe(calcularInss(1500).desconto);
    expect(result.bruto).toBeGreaterThan(result.valorFerias + result.tercoConstitucional);
  });

  it("inclui média de horas extras na base", () => {
    const result = calcularFerias({ salario: 3000, mediaHorasExtras: 300 });
    expect(result.salarioBase).toBe(3300);
    expect(result.valorFerias).toBe(3300);
  });

  it("rejeita dias e salário inválidos", () => {
    expect(() => calcularFerias({ salario: 0 })).toThrow("Salário inválido.");
    expect(() => calcularFerias({ salario: 2000, diasFerias: 0 })).toThrow("Dias de férias");
    expect(() => calcularFerias({ salario: 2000, diasFerias: 31 })).toThrow("Dias de férias");
    expect(() => calcularFerias({ salario: Number.NaN })).toThrow();
  });
});

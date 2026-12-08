import { describe, expect, it } from "vitest";
import {
  calcularAdicionalNoturno,
  calcularClt,
  calcularDsr,
  calcularHoraExtra,
  valorHora,
} from "../../src/lib/brasil/clt";
import { calcularInss } from "../../src/lib/brasil/impostos";

describe("calculadora CLT", () => {
  it("usa 220 horas mensais e hora extra de 50%/100%", () => {
    expect(valorHora(2200)).toBe(10);
    expect(calcularHoraExtra({ salario: 2200, quantidade: 10, adicional: 0.5 }).total).toBe(150);
    expect(calcularHoraExtra({ salario: 2200, quantidade: 4, adicional: 1 }).total).toBe(80);
  });

  it("calcula adicional noturno com hora reduzida", () => {
    const noturno = calcularAdicionalNoturno({
      salario: 2200,
      horasNoturnas: 8,
    });
    expect(noturno.horasEquivalentes).toBeCloseTo(9.14, 2);
    expect(noturno.total).toBeGreaterThan(8 * 10 * 0.2);
  });

  it("reparte DSR das variáveis pelos dias úteis", () => {
    expect(calcularDsr(150, 25, 5)).toBe(30);
    expect(calcularDsr(150, 0, 5)).toBe(0);
  });

  it("monta memória de cálculo com INSS/IRRF 2026", () => {
    const result = calcularClt({
      salario: 2200,
      horasExtras50: 10,
      diasUteis: 25,
      diasDsr: 5,
      uf: "SP",
    });
    expect(result.horasExtras50).toBe(150);
    expect(result.dsr).toBe(30);
    expect(result.bruto).toBe(2380);
    expect(result.inss).toBe(calcularInss(2380).desconto);
    expect(result.anoTabela).toBe(2026);
    expect(result.memoria.some((linha) => linha.descricao === "UF SP")).toBe(true);
    expect(result.liquido).toBe(result.bruto - result.inss - result.irrf);
  });

  it("rejeita entradas vazias ou negativas", () => {
    expect(() => calcularClt({ salario: 0 })).toThrow("Salário inválido.");
    expect(() => calcularHoraExtra({ salario: 1000, quantidade: -1, adicional: 0.5 })).toThrow();
  });
});

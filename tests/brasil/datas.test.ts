import { describe, expect, it } from "vitest";
import { anosCompletos, avosNoIntervalo, parseIsoDate } from "../../src/lib/brasil/datas";

describe("datas CLT", () => {
  it("conta avos só com 15 dias ou mais no mês", () => {
    const inicio14 = parseIsoDate("2026-01-18");
    const inicio15 = parseIsoDate("2026-01-17");
    const fimJaneiro = parseIsoDate("2026-01-31");
    expect(avosNoIntervalo(inicio14, fimJaneiro)).toBe(0);
    expect(avosNoIntervalo(inicio15, fimJaneiro)).toBe(1);
  });

  it("completa ano no aniversário de contrato", () => {
    const admissao = parseIsoDate("2025-01-02");
    expect(anosCompletos(admissao, parseIsoDate("2026-01-01"))).toBe(0);
    expect(anosCompletos(admissao, parseIsoDate("2026-01-02"))).toBe(1);
  });

  it("rejeita data vazia ou impossível", () => {
    expect(() => parseIsoDate("")).toThrow("Data inválida");
    expect(() => parseIsoDate("2026-02-29")).toThrow("Data inválida");
  });
});

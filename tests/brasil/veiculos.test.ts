import { describe, expect, it } from "vitest";
import { isValidPlaca, ufFromPlaca } from "../../src/lib/brasil/placa";
import { isValidRenavam } from "../../src/lib/brasil/renavam";
import { generateVeiculo } from "../../src/lib/brasil/veiculos";

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe("generateVeiculo", () => {
  it("gera ficha com placa, RENAVAM, marca/modelo, ano e cor", () => {
    const rng = mulberry32(1);
    const veiculo = generateVeiculo({ rng, uf: "SP", format: "mercosul" });

    expect(veiculo.marca.length).toBeGreaterThan(0);
    expect(veiculo.modelo.length).toBeGreaterThan(0);
    expect(veiculo.cor.length).toBeGreaterThan(0);
    expect(veiculo.combustivel.length).toBeGreaterThan(0);
    expect(veiculo.uf).toBe("SP");
    expect(ufFromPlaca(veiculo.placa)).toBe("SP");
    expect(isValidPlaca(veiculo.placa, "mercosul")).toBe(true);
    expect(isValidRenavam(veiculo.renavam)).toBe(true);
    expect(veiculo.renavamFormatado).toBe(
      `${veiculo.renavam.slice(0, 10)}-${veiculo.renavam.slice(10)}`,
    );
    expect(veiculo.ano).toBeGreaterThanOrEqual(1990);
    expect(veiculo.ano).toBeLessThanOrEqual(new Date().getFullYear());
  });

  it("respeita faixa de ano e formato antigo", () => {
    const rng = mulberry32(5);
    const veiculo = generateVeiculo({
      rng,
      format: "antiga",
      anoMin: 2010,
      anoMax: 2012,
    });
    expect(isValidPlaca(veiculo.placa, "antiga")).toBe(true);
    expect(veiculo.ano).toBeGreaterThanOrEqual(2010);
    expect(veiculo.ano).toBeLessThanOrEqual(2012);
    expect(isValidRenavam(veiculo.renavam)).toBe(true);
  });

  it("rejeita intervalo de ano invertido", () => {
    expect(() => generateVeiculo({ anoMin: 2020, anoMax: 2010 })).toThrow(/anoMax/);
  });

  it("produz registros distintos e sempre checksum-válidos", () => {
    const rng = mulberry32(88);
    const seen = new Set<string>();
    for (let i = 0; i < 30; i += 1) {
      const veiculo = generateVeiculo({ rng });
      expect(isValidPlaca(veiculo.placa)).toBe(true);
      expect(isValidRenavam(veiculo.renavam)).toBe(true);
      seen.add(`${veiculo.placa}|${veiculo.renavam}`);
    }
    expect(seen.size).toBe(30);
  });
});

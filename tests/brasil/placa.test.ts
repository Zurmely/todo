import { describe, expect, it } from "vitest";
import {
  convertPlaca,
  detectPlacaFormat,
  formatPlaca,
  generatePlaca,
  isValidPlaca,
  MERCOSUL_DIGIT_TO_LETTER,
  normalizePlaca,
  parsePlaca,
  UFS,
  ufFromPlaca,
} from "../../src/lib/brasil/placa";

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

describe("normalizePlaca / detectPlacaFormat", () => {
  it("normaliza hífen, espaços e minúsculas", () => {
    expect(normalizePlaca("abc-1234")).toBe("ABC1234");
    expect(normalizePlaca("ABC 1C34")).toBe("ABC1C34");
    expect(normalizePlaca("  abc1c34  ")).toBe("ABC1C34");
  });

  it("detecta formato antigo e Mercosul", () => {
    expect(detectPlacaFormat("ABC-1234")).toBe("antiga");
    expect(detectPlacaFormat("ABC1234")).toBe("antiga");
    expect(detectPlacaFormat("ABC1C34")).toBe("mercosul");
    expect(detectPlacaFormat("")).toBeNull();
    expect(detectPlacaFormat("ABC")).toBeNull();
    expect(detectPlacaFormat("1234")).toBeNull();
    expect(detectPlacaFormat("ABCD123")).toBeNull();
  });
});

describe("isValidPlaca", () => {
  it("rejeita vazio, inválido e formato errado", () => {
    expect(isValidPlaca("")).toBe(false);
    expect(isValidPlaca("   ")).toBe(false);
    expect(isValidPlaca("placa")).toBe(false);
    expect(isValidPlaca("ABC-1234", "mercosul")).toBe(false);
    expect(isValidPlaca("ABC1C34", "antiga")).toBe(false);
  });

  it("aceita antiga e Mercosul com ou sem máscara", () => {
    expect(isValidPlaca("ABC-1234")).toBe(true);
    expect(isValidPlaca("ABC1234", "antiga")).toBe(true);
    expect(isValidPlaca("ABC1C34", "mercosul")).toBe(true);
  });
});

describe("conversão Contran (Anexo II)", () => {
  it("converte o exemplo oficial ABC1234 → ABC1C34", () => {
    expect(convertPlaca("ABC-1234", "mercosul")).toBe("ABC1C34");
    expect(convertPlaca("ABC1234", "mercosul")).toBe("ABC1C34");
    expect(convertPlaca("ABC1C34", "antiga")).toBe("ABC-1234");
  });

  it("mapeia 0–9 para A–J na 5ª posição", () => {
    for (let digit = 0; digit <= 9; digit += 1) {
      const antiga = `XYZ1${digit}99`;
      const mercosul = convertPlaca(antiga, "mercosul");
      expect(mercosul).toBe(`XYZ1${MERCOSUL_DIGIT_TO_LETTER[digit]}99`);
      expect(convertPlaca(mercosul!, "antiga")).toBe(`XYZ-1${digit}99`);
    }
  });

  it("não converte Mercosul nativa (K–Z) para antiga", () => {
    expect(convertPlaca("ABC1K34", "antiga")).toBeNull();
    expect(parsePlaca("ABC1K34")?.convertivel).toBe(false);
    expect(isValidPlaca("ABC1K34", "mercosul")).toBe(true);
  });

  it("é idempotente quando o destino já é o formato atual", () => {
    expect(convertPlaca("ABC-1234", "antiga")).toBe("ABC-1234");
    expect(convertPlaca("ABC1C34", "mercosul")).toBe("ABC1C34");
  });

  it("retorna null para entrada inválida", () => {
    expect(convertPlaca("", "mercosul")).toBeNull();
    expect(convertPlaca("XXXX", "antiga")).toBeNull();
  });
});

describe("UF da 1ª série DENATRAN", () => {
  it("mapeia prefixos conhecidos", () => {
    expect(ufFromPlaca("ABC-1234")).toBe("PR");
    expect(ufFromPlaca("BFA1A00")).toBe("SP");
    expect(ufFromPlaca("KMF0001")).toBe("RJ");
  });

  it("gera placa cuja UF pedida casa com as três letras", () => {
    const rng = mulberry32(7);
    for (const uf of UFS) {
      const placa = generatePlaca({ uf, format: "antiga", rng });
      expect(ufFromPlaca(placa)).toBe(uf);
      expect(isValidPlaca(placa, "antiga")).toBe(true);
    }
  });
});

describe("generatePlaca", () => {
  it("gera Mercosul convertível por padrão", () => {
    const rng = mulberry32(42);
    for (let i = 0; i < 40; i += 1) {
      const placa = generatePlaca({ rng });
      expect(isValidPlaca(placa, "mercosul")).toBe(true);
      expect(parsePlaca(placa)?.convertivel).toBe(true);
      expect(convertPlaca(placa, "antiga")).toMatch(/^[A-Z]{3}-\d{4}$/);
    }
  });

  it("gera antiga mascarada e sem máscara", () => {
    const rng = mulberry32(99);
    const masked = generatePlaca({ format: "antiga", masked: true, rng });
    const raw = generatePlaca({ format: "antiga", masked: false, rng });
    expect(masked).toMatch(/^[A-Z]{3}-\d{4}$/);
    expect(raw).toMatch(/^[A-Z]{3}\d{4}$/);
    expect(formatPlaca(raw)).toMatch(/^[A-Z]{3}-\d{4}$/);
  });

  it("gera Mercosul nativa com 5ª letra K–Z", () => {
    const rng = mulberry32(123);
    for (let i = 0; i < 20; i += 1) {
      const placa = generatePlaca({ format: "mercosul", nativa: true, rng });
      expect(placa[4]).toMatch(/[K-Z]/);
      expect(convertPlaca(placa, "antiga")).toBeNull();
    }
  });
});

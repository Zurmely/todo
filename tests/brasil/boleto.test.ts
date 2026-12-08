import { describe, expect, it } from "vitest";
import {
  buildBarrasBancario,
  fatorToIsoDate,
  formatLinhaDigitavel,
  parseBoleto,
} from "../../src/lib/brasil/boleto";
import { mod10, mod11Arrecadacao } from "../../src/lib/brasil/mod";

describe("boleto bancário", () => {
  const barras = buildBarrasBancario({
    banco: "237",
    moeda: "9",
    fatorVencimento: "2000",
    valorCentavos: "12345",
    campoLivre: "1234567890123456789012345",
  });

  it("builds 44-digit barcode with módulo 11 DV and roundtrips linha digitável", () => {
    expect(barras).toHaveLength(44);
    const fromBarras = parseBoleto(barras);
    expect(fromBarras.ok).toBe(true);
    if (!fromBarras.ok) return;
    expect(fromBarras.kind).toBe("bancario");
    expect(fromBarras.codigoBarras).toBe(barras);
    expect(fromBarras.linhaDigitavel).toHaveLength(47);
    expect(fromBarras.valor).toBe("123.45");
    expect(fromBarras.banco).toBe("237");
    expect(fromBarras.linhaMascarada).toMatch(
      /^\d{5}\.\d{5} \d{5}\.\d{6} \d{5}\.\d{6} \d \d{14}$/,
    );

    const fromLinha = parseBoleto(fromBarras.linhaMascarada);
    expect(fromLinha.ok).toBe(true);
    if (fromLinha.ok) {
      expect(fromLinha.codigoBarras).toBe(barras);
      expect(fromLinha.linhaDigitavel).toBe(fromBarras.linhaDigitavel);
    }
  });

  it("formats the Febraban visual mask", () => {
    const parsed = parseBoleto(barras);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(formatLinhaDigitavel(parsed.linhaDigitavel)).toBe(parsed.linhaMascarada);
  });

  it("rejects a tampered field DV", () => {
    const parsed = parseBoleto(barras);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const linha = parsed.linhaDigitavel;
    const flipped = `${linha.slice(0, 9)}${(Number(linha[9]) + 1) % 10}${linha.slice(10)}`;
    const bad = parseBoleto(flipped);
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.error).toMatch(/dígito verificador/i);
  });

  it("converts fator de vencimento using the 1997 base", () => {
    expect(fatorToIsoDate(1000, new Date("2010-01-01T00:00:00Z"))).toBe("2000-07-03");
  });
});

describe("boleto arrecadação", () => {
  it("roundtrips 48-digit linha and 44-digit barcode with módulo 10", () => {
    const corpo = "866" + "00000010000" + "1234567890123456789012345678";
    expect(corpo.length).toBe(42);
    const padded = (corpo + "00000000000000000000000000000000").slice(0, 43);
    expect(padded.length).toBe(43);
    const dv = mod10(padded);
    const barras = `${padded.slice(0, 3)}${dv}${padded.slice(3)}`;
    expect(barras).toHaveLength(44);
    expect(barras.startsWith("866")).toBe(true);

    const parsed = parseBoleto(barras);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.kind).toBe("arrecadacao");
    expect(parsed.linhaDigitavel).toHaveLength(48);
    expect(parsed.linhaMascarada).toMatch(
      /^\d{11}-\d \d{11}-\d \d{11}-\d \d{11}-\d$/,
    );

    const fromLinha = parseBoleto(parsed.linhaMascarada);
    expect(fromLinha.ok).toBe(true);
    if (fromLinha.ok) expect(fromLinha.codigoBarras).toBe(barras);
  });

  it("roundtrips arrecadação with módulo 11 (id 8)", () => {
    const padded = ("868" + "00000005000" + "1111111111222222222233333333" + "0").slice(0, 43);
    expect(padded.length).toBe(43);
    const dv = mod11Arrecadacao(padded);
    const barras = `${padded.slice(0, 3)}${dv}${padded.slice(3)}`;
    const parsed = parseBoleto(barras);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.kind).toBe("arrecadacao");
    expect(parseBoleto(parsed.linhaDigitavel).ok).toBe(true);
  });
});

describe("boleto invalid input", () => {
  it("rejects empty and wrong length", () => {
    expect(parseBoleto("").ok).toBe(false);
    expect(parseBoleto("123").ok).toBe(false);
  });
});

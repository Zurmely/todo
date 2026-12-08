import { mod10, mod11Arrecadacao, mod11BoletoBancario, onlyDigits } from "./mod";

export type BoletoKind = "bancario" | "arrecadacao";

export type BoletoOk = {
  ok: true;
  kind: BoletoKind;
  linhaDigitavel: string;
  linhaMascarada: string;
  codigoBarras: string;
  banco?: string;
  moeda?: string;
  fatorVencimento?: string;
  vencimento?: string | null;
  valorCentavos: string;
  valor: string;
  campoLivre?: string;
  segmento?: string;
};

export type BoletoErr = { ok: false; error: string };

export type BoletoResult = BoletoOk | BoletoErr;

const BANCO_MASK = "00000.00000 00000.000000 00000.000000 0 00000000000000";

/** Febraban first cycle: 07/10/1997 + fator days. Fator 1000 = 03/07/2000. */
const FATOR_BASE = Date.UTC(1997, 9, 7);
/** New cycle starts 22/02/2025 with fator 1000 again. */
const FATOR_RESET = Date.UTC(2025, 1, 22);

function maskByPattern(digits: string, pattern: string): string {
  let i = 0;
  let out = "";
  for (const ch of pattern) {
    if (ch === "0") {
      out += digits[i] ?? "0";
      i++;
    } else {
      out += ch;
    }
  }
  return out;
}

export function formatLinhaDigitavel(linha: string): string {
  const d = onlyDigits(linha);
  if (d.length === 47) return maskByPattern(d, BANCO_MASK);
  if (d.length === 48) {
    const blocks = [d.slice(0, 12), d.slice(12, 24), d.slice(24, 36), d.slice(36, 48)];
    return blocks.map((b) => `${b.slice(0, 11)}-${b.slice(11)}`).join(" ");
  }
  return d;
}

function centavosToReais(centavos: string): string {
  const padded = centavos.replace(/^0+(?=\d)/, "") || "0";
  const n = BigInt(padded);
  const whole = n / 100n;
  const frac = n % 100n;
  return `${whole}.${frac.toString().padStart(2, "0")}`;
}

function addUtcDays(utc: number, days: number): Date {
  return new Date(utc + days * 86_400_000);
}

/**
 * Converts a 4-digit due-date factor to ISO date (UTC calendar day).
 * Uses the 1997 cycle until 21/02/2025, then the 2025 reset.
 */
export function fatorToIsoDate(fator: number, now: Date = new Date()): string | null {
  if (!Number.isInteger(fator) || fator < 1000 || fator > 9999) return null;
  const classic = addUtcDays(FATOR_BASE, fator);
  const classicUtc = Date.UTC(classic.getUTCFullYear(), classic.getUTCMonth(), classic.getUTCDate());
  if (classicUtc < FATOR_RESET) {
    const nowUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    if (nowUtc >= FATOR_RESET) {
      return addUtcDays(FATOR_RESET, fator - 1000).toISOString().slice(0, 10);
    }
  }
  return classic.toISOString().slice(0, 10);
}

export function barrasBancarioToLinha(barras: string): string {
  const b = onlyDigits(barras);
  if (b.length !== 44) throw new Error("Código de barras bancário deve ter 44 dígitos.");
  const bancoMoeda = b.slice(0, 4);
  const dv = b[4]!;
  const fatorValor = b.slice(5, 19);
  const livre = b.slice(19);
  const c1 = bancoMoeda + livre.slice(0, 5);
  const c2 = livre.slice(5, 15);
  const c3 = livre.slice(15, 25);
  return `${c1}${mod10(c1)}${c2}${mod10(c2)}${c3}${mod10(c3)}${dv}${fatorValor}`;
}

export function linhaBancarioToBarras(linha: string): string {
  const d = onlyDigits(linha);
  if (d.length !== 47) throw new Error("Linha digitável bancária deve ter 47 dígitos.");
  const campo1 = d.slice(0, 9);
  const dv1 = d[9]!;
  const campo2 = d.slice(10, 20);
  const dv2 = d[20]!;
  const campo3 = d.slice(21, 31);
  const dv3 = d[31]!;
  const dvGeral = d[32]!;
  const fatorValor = d.slice(33, 47);
  if (mod10(campo1) !== Number(dv1)) throw new Error("Dígito verificador do campo 1 inválido.");
  if (mod10(campo2) !== Number(dv2)) throw new Error("Dígito verificador do campo 2 inválido.");
  if (mod10(campo3) !== Number(dv3)) throw new Error("Dígito verificador do campo 3 inválido.");
  const bancoMoeda = campo1.slice(0, 4);
  const livre = campo1.slice(4) + campo2 + campo3;
  const semDv = bancoMoeda + fatorValor + livre;
  const esperado = mod11BoletoBancario(semDv);
  if (esperado !== Number(dvGeral)) {
    throw new Error("Dígito verificador geral inválido.");
  }
  return `${bancoMoeda}${dvGeral}${fatorValor}${livre}`;
}

function arrecadacaoDvMode(barras: string): "mod10" | "mod11" {
  const idValor = barras[2]!;
  if (idValor === "6" || idValor === "7") return "mod10";
  if (idValor === "8" || idValor === "9") return "mod11";
  throw new Error("Identificador de valor da arrecadação inválido.");
}

function arrecadacaoDv(digits: string, mode: "mod10" | "mod11"): number {
  return mode === "mod10" ? mod10(digits) : mod11Arrecadacao(digits);
}

export function barrasArrecadacaoToLinha(barras: string): string {
  const b = onlyDigits(barras);
  if (b.length !== 44) throw new Error("Código de barras de arrecadação deve ter 44 dígitos.");
  if (b[0] !== "8") throw new Error("Arrecadação deve começar com 8.");
  const mode = arrecadacaoDvMode(b);
  const chunks = [b.slice(0, 11), b.slice(11, 22), b.slice(22, 33), b.slice(33, 44)];
  return chunks.map((c) => `${c}${arrecadacaoDv(c, mode)}`).join("");
}

export function linhaArrecadacaoToBarras(linha: string): string {
  const d = onlyDigits(linha);
  if (d.length !== 48) throw new Error("Linha digitável de arrecadação deve ter 48 dígitos.");
  if (d[0] !== "8") throw new Error("Arrecadação deve começar com 8.");
  const blocks = [d.slice(0, 12), d.slice(12, 24), d.slice(24, 36), d.slice(36, 48)];
  const mode = arrecadacaoDvMode(blocks[0]!);
  const barrasParts: string[] = [];
  for (const block of blocks) {
    const corpo = block.slice(0, 11);
    const dv = Number(block[11]);
    if (arrecadacaoDv(corpo, mode) !== dv) {
      throw new Error("Dígito verificador da linha de arrecadação inválido.");
    }
    barrasParts.push(corpo);
  }
  const barras = barrasParts.join("");
  const semDv = barras.slice(0, 3) + barras.slice(4);
  const geral = arrecadacaoDv(semDv, mode);
  if (geral !== Number(barras[3])) {
    throw new Error("Dígito verificador geral da arrecadação inválido.");
  }
  return barras;
}

export function buildBarrasBancario(input: {
  banco: string;
  moeda?: string;
  fatorVencimento: string;
  valorCentavos: string;
  campoLivre: string;
}): string {
  const banco = onlyDigits(input.banco).padStart(3, "0").slice(0, 3);
  const moeda = onlyDigits(input.moeda ?? "9").slice(0, 1) || "9";
  const fator = onlyDigits(input.fatorVencimento).padStart(4, "0").slice(-4);
  const valor = onlyDigits(input.valorCentavos).padStart(10, "0").slice(-10);
  const livre = onlyDigits(input.campoLivre).padStart(25, "0").slice(0, 25);
  if (livre.length !== 25) throw new Error("Campo livre deve ter 25 dígitos.");
  const semDv = `${banco}${moeda}${fator}${valor}${livre}`;
  const dv = mod11BoletoBancario(semDv);
  return `${banco}${moeda}${dv}${fator}${valor}${livre}`;
}

export function parseBoleto(input: string): BoletoResult {
  const d = onlyDigits(input);
  if (!d) return { ok: false, error: "Informe a linha digitável ou o código de barras." };
  if (![44, 47, 48].includes(d.length)) {
    return {
      ok: false,
      error: `Tamanho inválido (${d.length} dígitos). Use 47/44 (bancário) ou 48/44 (arrecadação).`,
    };
  }
  try {
    const looksArrecadacao =
      (d.length === 48 && d[0] === "8") ||
      (d.length === 44 && d[0] === "8" && ["6", "7", "8", "9"].includes(d[2] ?? ""));

    const parseBancario = (): BoletoOk => {
      const barras = d.length === 47 ? linhaBancarioToBarras(d) : d;
      if (barras.length !== 44) throw new Error("Código de barras bancário deve ter 44 dígitos.");
      const semDv = barras.slice(0, 4) + barras.slice(5);
      if (mod11BoletoBancario(semDv) !== Number(barras[4])) {
        throw new Error("Dígito verificador geral inválido.");
      }
      if (d.length === 47) {
        // field DVs already checked in linhaBancarioToBarras
      } else {
        barrasBancarioToLinha(barras);
      }
      const linha = barrasBancarioToLinha(barras);
      const valorCentavos = barras.slice(9, 19);
      const fator = Number(barras.slice(5, 9));
      return {
        ok: true,
        kind: "bancario",
        linhaDigitavel: linha,
        linhaMascarada: formatLinhaDigitavel(linha),
        codigoBarras: barras,
        banco: barras.slice(0, 3),
        moeda: barras[3],
        fatorVencimento: barras.slice(5, 9),
        vencimento: fatorToIsoDate(fator),
        valorCentavos,
        valor: centavosToReais(valorCentavos),
        campoLivre: barras.slice(19),
      };
    };

    const parseArrecadacao = (): BoletoOk => {
      const barras = d.length === 48 ? linhaArrecadacaoToBarras(d) : d;
      linhaArrecadacaoToBarras(barrasArrecadacaoToLinha(barras));
      const linha = barrasArrecadacaoToLinha(barras);
      const valorCentavos = barras.slice(4, 15);
      return {
        ok: true,
        kind: "arrecadacao",
        linhaDigitavel: linha,
        linhaMascarada: formatLinhaDigitavel(linha),
        codigoBarras: barras,
        segmento: barras[1],
        valorCentavos,
        valor: centavosToReais(valorCentavos),
      };
    };

    if (d.length === 47) return parseBancario();
    if (d.length === 48) return parseArrecadacao();
    if (looksArrecadacao) {
      try {
        return parseArrecadacao();
      } catch {
        return parseBancario();
      }
    }
    return parseBancario();
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Boleto inválido." };
  }
}

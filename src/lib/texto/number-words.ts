const UNITS = [
  "zero",
  "um",
  "dois",
  "três",
  "quatro",
  "cinco",
  "seis",
  "sete",
  "oito",
  "nove",
  "dez",
  "onze",
  "doze",
  "treze",
  "quatorze",
  "quinze",
  "dezesseis",
  "dezessete",
  "dezoito",
  "dezenove",
];
const TENS = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
const HUNDREDS = ["", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"];

function under1000(n: number): string {
  if (n === 0) return "";
  if (n < 20) return UNITS[n]!;
  if (n < 100) {
    const t = Math.floor(n / 10);
    const u = n % 10;
    return u ? `${TENS[t]} e ${UNITS[u]}` : TENS[t]!;
  }
  if (n === 100) return "cem";
  const h = Math.floor(n / 100);
  const r = n % 100;
  return r ? `${HUNDREDS[h]} e ${under1000(r)}` : HUNDREDS[h]!;
}

/** Inteiros 0–999_999 em português (simplificado). */
export function numberToWordsPt(value: number): string {
  if (!Number.isFinite(value) || !Number.isInteger(value)) {
    throw new Error("Informe um número inteiro válido.");
  }
  if (value < 0) return `menos ${numberToWordsPt(-value)}`;
  if (value === 0) return "zero";
  if (value >= 1_000_000) return value.toLocaleString("pt-BR");

  const thousands = Math.floor(value / 1000);
  const rest = value % 1000;
  const parts: string[] = [];
  if (thousands) {
    parts.push(thousands === 1 ? "mil" : `${under1000(thousands)} mil`);
  }
  if (rest) parts.push(under1000(rest));
  return parts.join(" e ");
}
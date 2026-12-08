import { BANCOS, type Banco } from "./bancos-data";

export type { Banco };
export { BANCOS };

function fold(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function normalizeBancoCodigo(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (!digits) return "";
  return digits.padStart(3, "0").slice(-3);
}

export function getBanco(codigo: string): Banco | undefined {
  const padded = normalizeBancoCodigo(codigo);
  if (!padded) return undefined;
  return BANCOS.find((b) => b.codigo === padded);
}

/** Lookup by COMPE code or name fragment. Local table only. */
export function findBancos(query: string): Banco[] {
  const raw = query.trim();
  if (!raw) return [...BANCOS];

  const asCode = normalizeBancoCodigo(raw);
  if (/^\d{1,3}$/.test(raw.replace(/\s/g, ""))) {
    const exact = getBanco(asCode);
    return exact ? [exact] : [];
  }

  const needle = fold(raw);
  if (!needle) return [...BANCOS];
  return BANCOS.filter(
    (b) => fold(b.nome).includes(needle) || fold(b.nomeReduzido).includes(needle) || b.codigo === asCode,
  );
}

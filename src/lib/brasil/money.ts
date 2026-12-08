/** Round half-up to 2 decimal places (folha BRL). */
export function roundBRL(value: number): number {
  if (!Number.isFinite(value)) {
    throw new Error("Valor monetário inválido.");
  }
  return Math.round(Number((value * 100).toFixed(8))) / 100;
}

export function formatBRL(value: number): string {
  return roundBRL(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function assertFiniteNonNegative(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${label} inválido.`);
  }
}

export function assertPositive(value: number, label: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${label} inválido.`);
  }
}

export type LinhaMemoria = {
  descricao: string;
  valor: number;
  detalhe?: string;
};

export const DISCLAIMER_CALCULO =
  "Estimativa educativa com tabelas de 2026. Não é aconselhamento jurídico, trabalhista ou contábil e não substitui eSocial, holerite oficial, PGDAS-D ou profissional habilitado. O processamento é local: nada é enviado a um servidor.";

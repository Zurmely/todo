import {
  assertFiniteNonNegative,
  assertPositive,
  DISCLAIMER_CALCULO,
  formatBRL,
  roundBRL,
  type LinhaMemoria,
} from "./money";
import { ANO_TABELA, TABELA_FGTS_2026 } from "./tabelas";

export type TipoMultaFgts = "sem-justa-causa" | "acordo";

export type FgtsInput = {
  salario: number;
  meses?: number;
  saldoInicial?: number;
  aprendiz?: boolean;
  jurosAnuais?: number;
  trMensal?: number;
  tipoMulta?: TipoMultaFgts;
};

export type FgtsResult = {
  anoTabela: number;
  aliquota: number;
  depositoMensal: number;
  depositos: number;
  rendimento: number;
  saldo: number;
  multa: number;
  aliquotaMulta: number;
  saqueAniversario: number;
  memoria: LinhaMemoria[];
  disclaimer: string;
};

export function depositoMensalFgts(salario: number, aprendiz = false): number {
  assertFiniteNonNegative(salario, "Salário");
  const aliquota = aprendiz ? TABELA_FGTS_2026.aliquotaAprendiz : TABELA_FGTS_2026.aliquota;
  return roundBRL(salario * aliquota);
}

export function multaRescisoriaFgts(saldo: number, tipo: TipoMultaFgts = "sem-justa-causa"): number {
  assertFiniteNonNegative(saldo, "Saldo FGTS");
  const aliquota = tipo === "acordo" ? TABELA_FGTS_2026.multaAcordo : TABELA_FGTS_2026.multaSemJustaCausa;
  return roundBRL(saldo * aliquota);
}

export function saqueAniversarioFgts(saldo: number): number {
  assertFiniteNonNegative(saldo, "Saldo FGTS");
  const faixa = TABELA_FGTS_2026.saqueAniversario.find((item) => saldo <= item.ate);
  if (!faixa) return 0;
  return roundBRL(saldo * faixa.aliquota + faixa.parcelaAdicional);
}

function taxaMensal(jurosAnuais: number, trMensal: number): number {
  return (1 + jurosAnuais) ** (1 / 12) - 1 + trMensal;
}

/**
 * Projeção simples: juros de 3% a.a. capitalizados mensalmente + TR mensal
 * opcional. Default da TR = 0 (não simula TR diária da Caixa).
 */
export function projetarFgts(input: FgtsInput): FgtsResult {
  const salario = input.salario;
  const meses = input.meses ?? 12;
  const saldoInicial = input.saldoInicial ?? 0;
  const aprendiz = Boolean(input.aprendiz);
  const jurosAnuais = input.jurosAnuais ?? TABELA_FGTS_2026.jurosAnuais;
  const trMensal = input.trMensal ?? TABELA_FGTS_2026.trMensalPadrao;
  const tipoMulta = input.tipoMulta ?? "sem-justa-causa";

  assertPositive(salario, "Salário");
  assertFiniteNonNegative(saldoInicial, "Saldo inicial");
  assertFiniteNonNegative(jurosAnuais, "Juros anuais");
  assertFiniteNonNegative(trMensal, "TR mensal");
  if (!Number.isInteger(meses) || meses < 0) {
    throw new Error("Meses inválidos.");
  }

  const aliquota = aprendiz ? TABELA_FGTS_2026.aliquotaAprendiz : TABELA_FGTS_2026.aliquota;
  const deposito = roundBRL(salario * aliquota);
  const mensal = taxaMensal(jurosAnuais, trMensal);
  let saldo = saldoInicial;
  let depositos = 0;
  for (let i = 0; i < meses; i += 1) {
    saldo = saldo * (1 + mensal) + deposito;
    depositos += deposito;
  }
  saldo = roundBRL(saldo);
  depositos = roundBRL(depositos);
  const rendimento = roundBRL(saldo - saldoInicial - depositos);
  const multa = multaRescisoriaFgts(saldo, tipoMulta);
  const saque = saqueAniversarioFgts(saldo);

  const memoria: LinhaMemoria[] = [
    {
      descricao: "Depósito mensal",
      valor: deposito,
      detalhe: `${Math.round(aliquota * 100)}% sobre o salário (Lei 8.036/1990)`,
    },
    { descricao: `Depósitos em ${meses} meses`, valor: depositos },
    {
      descricao: "Rendimento projetado",
      valor: rendimento,
      detalhe: `Juros ${roundBRL(jurosAnuais * 100)}% a.a. + TR mensal ${trMensal}`,
    },
    { descricao: "Saldo projetado", valor: saldo },
    {
      descricao: `Multa rescisória (${Math.round((tipoMulta === "acordo" ? TABELA_FGTS_2026.multaAcordo : TABELA_FGTS_2026.multaSemJustaCausa) * 100)}%)`,
      valor: multa,
    },
    { descricao: "Saque-aniversário estimado", valor: saque },
  ];

  return {
    anoTabela: ANO_TABELA,
    aliquota,
    depositoMensal: deposito,
    depositos,
    rendimento,
    saldo,
    multa,
    aliquotaMulta: tipoMulta === "acordo" ? TABELA_FGTS_2026.multaAcordo : TABELA_FGTS_2026.multaSemJustaCausa,
    saqueAniversario: saque,
    memoria,
    disclaimer: DISCLAIMER_CALCULO,
  };
}

export function formatarResumoFgts(result: FgtsResult): string {
  const linhas = result.memoria
    .map((linha) => `${linha.descricao}: ${formatBRL(linha.valor)}`)
    .join("\n");
  return `Calculadora FGTS (regras ${result.anoTabela})\n${linhas}\n\n${result.disclaimer}`;
}

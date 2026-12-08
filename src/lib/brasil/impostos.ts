import { assertFiniteNonNegative, roundBRL } from "./money";
import {
  TABELA_INSS_2026,
  TABELA_IRRF_2026,
  type TabelaInss,
  type TabelaIrrf,
} from "./tabelas";

export type InssResult = {
  ano: number;
  fonte: string;
  base: number;
  desconto: number;
  aliquotaEfetiva: number;
  teto: number;
  atingiuTeto: boolean;
  faixas: {
    ate: number;
    aliquota: number;
    base: number;
    valor: number;
  }[];
};

export function calcularInss(
  salarioContribuicao: number,
  tabela: TabelaInss = TABELA_INSS_2026,
): InssResult {
  assertFiniteNonNegative(salarioContribuicao, "Salário de contribuição");
  const base = Math.min(salarioContribuicao, tabela.teto);
  let anterior = 0;
  let total = 0;
  const faixas: InssResult["faixas"] = [];

  for (const faixa of tabela.faixas) {
    const tetoFaixa = Math.min(faixa.ate, tabela.teto);
    const parcela = Math.max(0, Math.min(base, tetoFaixa) - anterior);
    const valor = parcela * faixa.aliquota;
    if (parcela > 0) {
      faixas.push({
        ate: tetoFaixa,
        aliquota: faixa.aliquota,
        base: roundBRL(parcela),
        valor: roundBRL(valor),
      });
    }
    total += valor;
    anterior = tetoFaixa;
  }

  const desconto = roundBRL(total);
  return {
    ano: tabela.ano,
    fonte: tabela.fonte,
    base: roundBRL(base),
    desconto,
    aliquotaEfetiva: salarioContribuicao === 0 ? 0 : roundBRL(desconto / salarioContribuicao),
    teto: tabela.teto,
    atingiuTeto: salarioContribuicao > tabela.teto,
    faixas,
  };
}

export type IrrfInput = {
  rendimentoTributavel: number;
  inss?: number;
  dependentes?: number;
  outrasDeducoes?: number;
  /**
   * `auto` (padrão) escolhe o menor imposto entre deduções legais e
   * desconto simplificado de R$ 607,20.
   */
  descontoSimplificado?: "auto" | boolean;
};

export type IrrfResult = {
  ano: number;
  fonte: string;
  rendimentoTributavel: number;
  base: number;
  aliquota: number;
  parcelaADeduzir: number;
  impostoAntesReducao: number;
  reducaoLei15270: number;
  imposto: number;
  usouDescontoSimplificado: boolean;
  deducaoLegal: number;
  descontoSimplificado: number;
};

function impostoProgressivo(base: number, tabela: TabelaIrrf): {
  base: number;
  aliquota: number;
  parcelaADeduzir: number;
  imposto: number;
} {
  const faixa =
    tabela.faixas.find((item) => base <= item.ate) ?? tabela.faixas[tabela.faixas.length - 1];
  if (!faixa) {
    throw new Error("Tabela IRRF sem faixas.");
  }
  const bruto = base * faixa.aliquota - faixa.deducao;
  return {
    base: roundBRL(base),
    aliquota: faixa.aliquota,
    parcelaADeduzir: faixa.deducao,
    imposto: roundBRL(Math.max(0, bruto)),
  };
}

function reducaoMensal(rendimento: number, imposto: number, tabela: TabelaIrrf): number {
  const { reducao } = tabela;
  if (rendimento <= 0 || imposto <= 0) return 0;
  if (rendimento <= reducao.ateIsento) {
    return Math.min(imposto, reducao.tetoReducaoIsento);
  }
  if (rendimento <= reducao.ateLinear) {
    const valor = reducao.interceptoLinear - reducao.coeficienteLinear * rendimento;
    return Math.min(imposto, Math.max(0, roundBRL(valor)));
  }
  return 0;
}

export function calcularIrrf(
  input: IrrfInput,
  tabela: TabelaIrrf = TABELA_IRRF_2026,
): IrrfResult {
  const rendimento = input.rendimentoTributavel;
  const inss = input.inss ?? 0;
  const dependentes = input.dependentes ?? 0;
  const outras = input.outrasDeducoes ?? 0;
  assertFiniteNonNegative(rendimento, "Rendimento tributável");
  assertFiniteNonNegative(inss, "INSS");
  assertFiniteNonNegative(dependentes, "Dependentes");
  assertFiniteNonNegative(outras, "Outras deduções");
  if (!Number.isInteger(dependentes)) {
    throw new Error("Dependentes inválido.");
  }

  const deducaoLegal = inss + dependentes * tabela.deducaoDependente + outras;
  const baseLegal = Math.max(0, rendimento - deducaoLegal);
  const baseSimplificada = Math.max(0, rendimento - tabela.descontoSimplificado);
  const legal = impostoProgressivo(baseLegal, tabela);
  const simplificado = impostoProgressivo(baseSimplificada, tabela);

  const preferSimplificado =
    input.descontoSimplificado === true
      ? true
      : input.descontoSimplificado === false
        ? false
        : simplificado.imposto <= legal.imposto;

  const escolhido = preferSimplificado ? simplificado : legal;
  const reducao = reducaoMensal(rendimento, escolhido.imposto, tabela);
  const imposto = roundBRL(Math.max(0, escolhido.imposto - reducao));

  return {
    ano: tabela.ano,
    fonte: tabela.fonte,
    rendimentoTributavel: roundBRL(rendimento),
    base: escolhido.base,
    aliquota: escolhido.aliquota,
    parcelaADeduzir: escolhido.parcelaADeduzir,
    impostoAntesReducao: escolhido.imposto,
    reducaoLei15270: roundBRL(reducao),
    imposto,
    usouDescontoSimplificado: preferSimplificado,
    deducaoLegal: roundBRL(deducaoLegal),
    descontoSimplificado: tabela.descontoSimplificado,
  };
}

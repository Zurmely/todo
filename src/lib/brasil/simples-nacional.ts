import {
  assertFiniteNonNegative,
  DISCLAIMER_CALCULO,
  formatBRL,
  roundBRL,
  type LinhaMemoria,
} from "./money";
import {
  ANO_TABELA,
  FATOR_R_ANEXO_III,
  TABELA_SIMPLES_2026,
  type AnexoSimples,
  type FaixaSimples,
} from "./tabelas";

export type SimplesNacionalInput = {
  anexo: AnexoSimples;
  rbt12: number;
  receitaMes: number;
  /** Folha dos 12 meses (Fator R). Usada no Anexo V. */
  folha12?: number;
};

export type SimplesNacionalResult = {
  anoVigencia: number;
  anexoInformado: AnexoSimples;
  anexoAplicado: AnexoSimples;
  fatorR?: number;
  faixa: number;
  rbt12: number;
  receitaMes: number;
  aliquotaNominal: number;
  parcelaDeduzir: number;
  aliquotaEfetiva: number;
  das: number;
  memoria: LinhaMemoria[];
  disclaimer: string;
};

function faixaDoAnexo(anexo: AnexoSimples, rbt12: number): { faixa: number; dados: FaixaSimples } {
  const tabela = TABELA_SIMPLES_2026.anexos[anexo];
  if (rbt12 === 0) {
    const primeira = tabela[0];
    if (!primeira) throw new Error("Tabela do Simples Nacional sem faixas.");
    return { faixa: 1, dados: primeira };
  }
  const index = tabela.findIndex((item) => rbt12 <= item.ate);
  if (index < 0) {
    throw new Error(
      `RBT12 acima do limite do Simples Nacional (${formatBRL(TABELA_SIMPLES_2026.limiteRbt12)}).`,
    );
  }
  const dados = tabela[index];
  if (!dados) throw new Error("Faixa do Simples Nacional não encontrada.");
  return { faixa: index + 1, dados };
}

export function calcularSimplesNacional(input: SimplesNacionalInput): SimplesNacionalResult {
  const anexos: AnexoSimples[] = ["I", "II", "III", "IV", "V"];
  if (!anexos.includes(input.anexo)) {
    throw new Error("Anexo inválido. Use I, II, III, IV ou V.");
  }
  assertFiniteNonNegative(input.rbt12, "RBT12");
  assertFiniteNonNegative(input.receitaMes, "Receita do mês");
  const folha12 = input.folha12 ?? 0;
  assertFiniteNonNegative(folha12, "Folha de 12 meses");
  if (input.rbt12 > TABELA_SIMPLES_2026.limiteRbt12) {
    throw new Error(
      `RBT12 acima do limite do Simples Nacional (${formatBRL(TABELA_SIMPLES_2026.limiteRbt12)}).`,
    );
  }

  let anexoAplicado = input.anexo;
  let fatorR: number | undefined;
  if (input.anexo === "V") {
    fatorR = input.rbt12 === 0 ? 0 : roundBRL(folha12 / input.rbt12);
    if (fatorR >= FATOR_R_ANEXO_III) {
      anexoAplicado = "III";
    }
  }

  const { faixa, dados } = faixaDoAnexo(anexoAplicado, input.rbt12);
  const aliquotaEfetiva =
    input.rbt12 === 0
      ? dados.aliquota
      : (input.rbt12 * dados.aliquota - dados.parcelaDeduzir) / input.rbt12;
  const efetivaArredondada = roundBRL(aliquotaEfetiva * 10000) / 10000;
  const das = roundBRL(input.receitaMes * aliquotaEfetiva);

  const memoria: LinhaMemoria[] = [
    { descricao: "RBT12", valor: roundBRL(input.rbt12) },
    { descricao: "Receita do mês", valor: roundBRL(input.receitaMes) },
    {
      descricao: `Anexo aplicado`,
      valor: 0,
      detalhe: anexoAplicado === input.anexo ? `Anexo ${anexoAplicado}` : `Anexo V → III (Fator R ${fatorR})`,
    },
    {
      descricao: `Faixa ${faixa}`,
      valor: 0,
      detalhe: `Alíquota nominal ${(dados.aliquota * 100).toFixed(2).replace(".", ",")}%`,
    },
    { descricao: "Parcela a deduzir", valor: dados.parcelaDeduzir },
    {
      descricao: "Alíquota efetiva",
      valor: roundBRL(aliquotaEfetiva * 100),
      detalhe: `${(efetivaArredondada * 100).toFixed(4).replace(".", ",")}%`,
    },
    { descricao: "DAS estimado", valor: das },
  ];

  return {
    anoVigencia: ANO_TABELA,
    anexoInformado: input.anexo,
    anexoAplicado,
    fatorR,
    faixa,
    rbt12: roundBRL(input.rbt12),
    receitaMes: roundBRL(input.receitaMes),
    aliquotaNominal: dados.aliquota,
    parcelaDeduzir: dados.parcelaDeduzir,
    aliquotaEfetiva,
    das,
    memoria,
    disclaimer: DISCLAIMER_CALCULO,
  };
}

export function formatarResumoSimples(result: SimplesNacionalResult): string {
  return [
    `Simples Nacional (estimativa ${result.anoVigencia})`,
    `Anexo informado: ${result.anexoInformado}`,
    `Anexo aplicado: ${result.anexoAplicado}`,
    `Faixa: ${result.faixa}`,
    `Alíquota nominal: ${(result.aliquotaNominal * 100).toFixed(2).replace(".", ",")}%`,
    `Parcela a deduzir: ${formatBRL(result.parcelaDeduzir)}`,
    `Alíquota efetiva: ${(result.aliquotaEfetiva * 100).toFixed(4).replace(".", ",")}%`,
    `DAS estimado: ${formatBRL(result.das)}`,
    "",
    result.disclaimer,
  ].join("\n");
}

import { calcularInss, calcularIrrf } from "./impostos";
import {
  assertFiniteNonNegative,
  assertPositive,
  DISCLAIMER_CALCULO,
  formatBRL,
  roundBRL,
  type LinhaMemoria,
} from "./money";
import { ALIQUOTA_VALE_TRANSPORTE, ANO_TABELA } from "./tabelas";

export type SalarioLiquidoInput = {
  salarioBruto: number;
  dependentes?: number;
  /**
   * `true` desconta 6% do bruto (teto legal do desconto do empregado).
   * Número = valor informado do desconto.
   */
  valeTransporte?: boolean | number;
  pensaoAlimenticia?: number;
  outrosDescontos?: number;
  outrosProventos?: number;
};

export type SalarioLiquidoResult = {
  anoTabela: number;
  bruto: number;
  inss: number;
  irrf: number;
  valeTransporte: number;
  pensaoAlimenticia: number;
  outrosDescontos: number;
  outrosProventos: number;
  liquido: number;
  linhas: LinhaMemoria[];
  resumoTexto: string;
  disclaimer: string;
};

export function calcularSalarioLiquido(input: SalarioLiquidoInput): SalarioLiquidoResult {
  const salario = input.salarioBruto;
  const dependentes = input.dependentes ?? 0;
  const pensao = input.pensaoAlimenticia ?? 0;
  const outrosDescontos = input.outrosDescontos ?? 0;
  const outrosProventos = input.outrosProventos ?? 0;

  assertPositive(salario, "Salário bruto");
  assertFiniteNonNegative(dependentes, "Dependentes");
  assertFiniteNonNegative(pensao, "Pensão alimentícia");
  assertFiniteNonNegative(outrosDescontos, "Outros descontos");
  assertFiniteNonNegative(outrosProventos, "Outros proventos");
  if (!Number.isInteger(dependentes)) {
    throw new Error("Dependentes inválido.");
  }

  let valeTransporte = 0;
  if (input.valeTransporte === true) {
    valeTransporte = roundBRL(salario * ALIQUOTA_VALE_TRANSPORTE);
  } else if (typeof input.valeTransporte === "number") {
    assertFiniteNonNegative(input.valeTransporte, "Vale-transporte");
    valeTransporte = roundBRL(input.valeTransporte);
  }

  const bruto = roundBRL(salario + outrosProventos);
  const inss = calcularInss(bruto);
  const irrf = calcularIrrf({
    rendimentoTributavel: bruto,
    inss: inss.desconto,
    dependentes,
    outrasDeducoes: pensao,
  });
  const liquido = roundBRL(
    bruto - inss.desconto - irrf.imposto - valeTransporte - pensao - outrosDescontos,
  );

  const linhas: LinhaMemoria[] = [
    { descricao: "Salário bruto", valor: roundBRL(salario) },
  ];
  if (outrosProventos > 0) {
    linhas.push({ descricao: "Outros proventos", valor: roundBRL(outrosProventos) });
  }
  linhas.push(
    { descricao: "INSS", valor: -inss.desconto, detalhe: `${inss.fonte}` },
    {
      descricao: "IRRF",
      valor: -irrf.imposto,
      detalhe: irrf.usouDescontoSimplificado
        ? "Desconto simplificado + redução Lei 15.270/2025"
        : "Deduções legais + redução Lei 15.270/2025",
    },
  );
  if (valeTransporte > 0) {
    linhas.push({
      descricao: "Vale-transporte",
      valor: -valeTransporte,
      detalhe: input.valeTransporte === true ? "6% do salário" : "Valor informado",
    });
  }
  if (pensao > 0) {
    linhas.push({ descricao: "Pensão alimentícia", valor: -roundBRL(pensao) });
  }
  if (outrosDescontos > 0) {
    linhas.push({ descricao: "Outros descontos", valor: -roundBRL(outrosDescontos) });
  }
  linhas.push({ descricao: "Salário líquido", valor: liquido });

  const resumoTexto = [
    `Salário líquido (tabelas ${ANO_TABELA})`,
    ...linhas.map((linha) => `${linha.descricao}: ${formatBRL(linha.valor)}`),
    "",
    DISCLAIMER_CALCULO,
  ].join("\n");

  return {
    anoTabela: ANO_TABELA,
    bruto,
    inss: inss.desconto,
    irrf: irrf.imposto,
    valeTransporte,
    pensaoAlimenticia: roundBRL(pensao),
    outrosDescontos: roundBRL(outrosDescontos),
    outrosProventos: roundBRL(outrosProventos),
    liquido,
    linhas,
    resumoTexto,
    disclaimer: DISCLAIMER_CALCULO,
  };
}

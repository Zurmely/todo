import { calcularInss, calcularIrrf } from "./impostos";
import {
  assertFiniteNonNegative,
  assertPositive,
  DISCLAIMER_CALCULO,
  formatBRL,
  roundBRL,
  type LinhaMemoria,
} from "./money";
import {
  ADICIONAL_HORA_EXTRA_100,
  ADICIONAL_HORA_EXTRA_50,
  ADICIONAL_NOTURNO,
  ANO_TABELA,
  HORAS_MENSAIS_CLT,
  MINUTOS_HORA_NOTURNA,
} from "./tabelas";

export type CltInput = {
  salario: number;
  horasMensais?: number;
  horasExtras50?: number;
  horasExtras100?: number;
  horasNoturnas?: number;
  adicionalNoturno?: number;
  horaNoturnaReduzida?: boolean;
  diasUteis?: number;
  diasDsr?: number;
  dependentes?: number;
  /** Aceito e registrado na memória; não há adicional estadual nesta estimativa. */
  uf?: string;
};

export type CltResult = {
  anoTabela: number;
  valorHora: number;
  horasExtras50: number;
  horasExtras100: number;
  adicionalNoturno: number;
  dsr: number;
  bruto: number;
  inss: number;
  irrf: number;
  liquido: number;
  memoria: LinhaMemoria[];
  disclaimer: string;
};

export function valorHora(salario: number, horasMensais = HORAS_MENSAIS_CLT): number {
  assertPositive(salario, "Salário");
  assertPositive(horasMensais, "Horas mensais");
  return roundBRL(salario / horasMensais);
}

export function calcularHoraExtra(input: {
  salario: number;
  horasMensais?: number;
  quantidade: number;
  adicional: number;
}): { valorHora: number; valorHoraExtra: number; total: number } {
  assertFiniteNonNegative(input.quantidade, "Quantidade de horas extras");
  assertFiniteNonNegative(input.adicional, "Adicional de hora extra");
  const hora = valorHora(input.salario, input.horasMensais ?? HORAS_MENSAIS_CLT);
  const valorHoraExtra = roundBRL(hora * (1 + input.adicional));
  return {
    valorHora: hora,
    valorHoraExtra,
    total: roundBRL(valorHoraExtra * input.quantidade),
  };
}

export function calcularAdicionalNoturno(input: {
  salario: number;
  horasMensais?: number;
  horasNoturnas: number;
  adicional?: number;
  horaReduzida?: boolean;
}): { valorHora: number; horasEquivalentes: number; total: number } {
  assertFiniteNonNegative(input.horasNoturnas, "Horas noturnas");
  const adicional = input.adicional ?? ADICIONAL_NOTURNO;
  assertFiniteNonNegative(adicional, "Adicional noturno");
  const hora = valorHora(input.salario, input.horasMensais ?? HORAS_MENSAIS_CLT);
  const horasEquivalentes =
    input.horaReduzida === false ? input.horasNoturnas : (input.horasNoturnas * 60) / MINUTOS_HORA_NOTURNA;
  const total = roundBRL(hora * horasEquivalentes * adicional);
  return { valorHora: hora, horasEquivalentes: roundBRL(horasEquivalentes), total };
}

export function calcularDsr(variaveis: number, diasUteis: number, diasDsr: number): number {
  assertFiniteNonNegative(variaveis, "Verbas variáveis");
  assertFiniteNonNegative(diasUteis, "Dias úteis");
  assertFiniteNonNegative(diasDsr, "Dias de DSR");
  if (diasUteis === 0) return 0;
  return roundBRL((variaveis / diasUteis) * diasDsr);
}

export function calcularClt(input: CltInput): CltResult {
  const salario = input.salario;
  const horasMensais = input.horasMensais ?? HORAS_MENSAIS_CLT;
  const q50 = input.horasExtras50 ?? 0;
  const q100 = input.horasExtras100 ?? 0;
  const qNot = input.horasNoturnas ?? 0;
  const diasUteis = input.diasUteis ?? 25;
  const diasDsr = input.diasDsr ?? 5;
  const dependentes = input.dependentes ?? 0;

  assertPositive(salario, "Salário");
  assertFiniteNonNegative(q50, "Horas extras 50%");
  assertFiniteNonNegative(q100, "Horas extras 100%");
  assertFiniteNonNegative(dependentes, "Dependentes");

  const hora = valorHora(salario, horasMensais);
  const extras50 = calcularHoraExtra({
    salario,
    horasMensais,
    quantidade: q50,
    adicional: ADICIONAL_HORA_EXTRA_50,
  }).total;
  const extras100 = calcularHoraExtra({
    salario,
    horasMensais,
    quantidade: q100,
    adicional: ADICIONAL_HORA_EXTRA_100,
  }).total;
  const noturno = calcularAdicionalNoturno({
    salario,
    horasMensais,
    horasNoturnas: qNot,
    adicional: input.adicionalNoturno ?? ADICIONAL_NOTURNO,
    horaReduzida: input.horaNoturnaReduzida,
  });
  const variaveis = roundBRL(extras50 + extras100 + noturno.total);
  const dsr = calcularDsr(variaveis, diasUteis, diasDsr);
  const bruto = roundBRL(salario + variaveis + dsr);
  const inss = calcularInss(bruto);
  const irrf = calcularIrrf({
    rendimentoTributavel: bruto,
    inss: inss.desconto,
    dependentes,
  });
  const liquido = roundBRL(bruto - inss.desconto - irrf.imposto);

  const memoria: LinhaMemoria[] = [
    { descricao: "Salário", valor: roundBRL(salario) },
    { descricao: "Valor da hora", valor: hora, detalhe: `${horasMensais} h/mês` },
    { descricao: "Horas extras 50%", valor: extras50, detalhe: `${q50} h` },
    { descricao: "Horas extras 100%", valor: extras100, detalhe: `${q100} h` },
    {
      descricao: "Adicional noturno",
      valor: noturno.total,
      detalhe: `${qNot} h relógio (${noturno.horasEquivalentes} h equivalentes)`,
    },
    { descricao: "DSR sobre variáveis", valor: dsr, detalhe: `${diasUteis} úteis / ${diasDsr} DSR` },
    { descricao: "Bruto", valor: bruto },
    {
      descricao: "INSS",
      valor: -inss.desconto,
      detalhe: `${inss.fonte}, ${inss.ano}`,
    },
    {
      descricao: "IRRF",
      valor: -irrf.imposto,
      detalhe: `${irrf.fonte}, ${irrf.ano}${irrf.usouDescontoSimplificado ? ", desconto simplificado" : ""}`,
    },
  ];
  if (input.uf) {
    memoria.push({
      descricao: `UF ${input.uf}`,
      valor: 0,
      detalhe: "Informada; sem adicional estadual nesta estimativa",
    });
  }
  memoria.push({ descricao: "Líquido", valor: liquido });

  return {
    anoTabela: ANO_TABELA,
    valorHora: hora,
    horasExtras50: extras50,
    horasExtras100: extras100,
    adicionalNoturno: noturno.total,
    dsr,
    bruto,
    inss: inss.desconto,
    irrf: irrf.imposto,
    liquido,
    memoria,
    disclaimer: DISCLAIMER_CALCULO,
  };
}

export function formatarResumoClt(result: CltResult): string {
  const linhas = result.memoria
    .map((linha) => `${linha.descricao}: ${formatBRL(linha.valor)}`)
    .join("\n");
  return `Calculadora CLT (tabelas ${result.anoTabela})\n${linhas}\n\n${result.disclaimer}`;
}

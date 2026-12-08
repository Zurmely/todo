import {
  addUtcDays,
  anosCompletos,
  avosNoIntervalo,
  formatIsoDate,
  inicioPeriodoAquisitivo,
  jan1Utc,
  parseIsoDate,
} from "./datas";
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
  AVISO_PREVIO_BASE_DIAS,
  AVISO_PREVIO_DIAS_POR_ANO,
  AVISO_PREVIO_MAX_DIAS,
  DIAS_FERIAS_COMPLETAS,
  DIAS_MES_COMERCIAL,
  TABELA_FGTS_2026,
} from "./tabelas";

export type MotivoRescisao =
  | "dispensa-sem-justa-causa"
  | "pedido-demissao"
  | "justa-causa"
  | "acordo"
  | "termino-contrato"
  | "culpa-reciproca";

export type AvisoPrevio = "indenizado" | "trabalhado" | "dispensado";

export type RescisaoInput = {
  salario: number;
  dataAdmissao: string;
  dataDemissao: string;
  motivo: MotivoRescisao;
  avisoPrevio?: AvisoPrevio;
  feriasVencidas?: number;
  mediaHorasExtras?: number;
  dependentes?: number;
  saldoFgts?: number;
};

export type RescisaoResult = {
  motivo: MotivoRescisao;
  dataAdmissao: string;
  dataDemissao: string;
  dataProjetada: string;
  anosCompletos: number;
  diasAviso: number;
  saldoSalario: number;
  avisoIndenizado: number;
  descontoAviso: number;
  decimoTerceiro: number;
  avosDecimo: number;
  feriasVencidas: number;
  tercoFeriasVencidas: number;
  feriasProporcionais: number;
  tercoFeriasProporcionais: number;
  avosFerias: number;
  baseInss: number;
  inss: number;
  irrf: number;
  multaFgts: number;
  aliquotaMultaFgts: number;
  saqueFgts: number;
  depositoFgtsMes: number;
  bruto: number;
  descontos: number;
  liquido: number;
  memoria: LinhaMemoria[];
  disclaimer: string;
};

function diasAvisoPrevio(anos: number): number {
  return Math.min(
    AVISO_PREVIO_MAX_DIAS,
    AVISO_PREVIO_BASE_DIAS + AVISO_PREVIO_DIAS_POR_ANO * anos,
  );
}

function regras(motivo: MotivoRescisao): {
  decimo: boolean;
  feriasProp: boolean;
  avisoEmpregador: boolean;
  avisoPedido: boolean;
  avisoMeio: boolean;
  multa: number;
  saqueFgts: number;
} {
  switch (motivo) {
    case "dispensa-sem-justa-causa":
      return {
        decimo: true,
        feriasProp: true,
        avisoEmpregador: true,
        avisoPedido: false,
        avisoMeio: false,
        multa: TABELA_FGTS_2026.multaSemJustaCausa,
        saqueFgts: 1,
      };
    case "pedido-demissao":
      return {
        decimo: true,
        feriasProp: true,
        avisoEmpregador: false,
        avisoPedido: true,
        avisoMeio: false,
        multa: 0,
        saqueFgts: 0,
      };
    case "justa-causa":
      return {
        decimo: false,
        feriasProp: false,
        avisoEmpregador: false,
        avisoPedido: false,
        avisoMeio: false,
        multa: 0,
        saqueFgts: 0,
      };
    case "acordo":
      return {
        decimo: true,
        feriasProp: true,
        avisoEmpregador: false,
        avisoPedido: false,
        avisoMeio: true,
        multa: TABELA_FGTS_2026.multaAcordo,
        saqueFgts: 0.8,
      };
    case "termino-contrato":
      return {
        decimo: true,
        feriasProp: true,
        avisoEmpregador: false,
        avisoPedido: false,
        avisoMeio: false,
        multa: 0,
        saqueFgts: 1,
      };
    case "culpa-reciproca":
      return {
        decimo: true,
        feriasProp: true,
        avisoEmpregador: true,
        avisoPedido: false,
        avisoMeio: false,
        multa: TABELA_FGTS_2026.multaAcordo,
        saqueFgts: 1,
      };
  }
}

/** 13º do ano da demissão (e do ano seguinte se o aviso projetar a data). */
function decimoProporcional(
  admissao: Date,
  demissao: Date,
  fimProjetado: Date,
  salarioBase: number,
): { valor: number; avos: number } {
  let avos = 0;
  let valor = 0;
  for (let year = demissao.getUTCFullYear(); year <= fimProjetado.getUTCFullYear(); year += 1) {
    const start = admissao > jan1Utc(year) ? admissao : jan1Utc(year);
    const endOfYear = new Date(Date.UTC(year, 11, 31));
    const end = fimProjetado < endOfYear ? fimProjetado : endOfYear;
    if (end < start) continue;
    const avosAno = Math.min(12, avosNoIntervalo(start, end));
    avos += avosAno;
    valor += (salarioBase * avosAno) / 12;
  }
  return { valor: roundBRL(valor), avos };
}

export function calcularRescisao(input: RescisaoInput): RescisaoResult {
  const salario = input.salario;
  const mediaExtras = input.mediaHorasExtras ?? 0;
  const dependentes = input.dependentes ?? 0;
  const feriasVencidasQtd = input.feriasVencidas ?? 0;
  const aviso = input.avisoPrevio ?? "indenizado";

  assertPositive(salario, "Salário");
  assertFiniteNonNegative(mediaExtras, "Média de horas extras");
  assertFiniteNonNegative(dependentes, "Dependentes");
  assertFiniteNonNegative(feriasVencidasQtd, "Férias vencidas");
  if (!Number.isInteger(feriasVencidasQtd) || feriasVencidasQtd > 2) {
    throw new Error("Férias vencidas inválidas.");
  }
  if (input.saldoFgts !== undefined) {
    assertFiniteNonNegative(input.saldoFgts, "Saldo FGTS");
  }

  const admissao = parseIsoDate(input.dataAdmissao);
  const demissao = parseIsoDate(input.dataDemissao);
  if (demissao < admissao) {
    throw new Error("Data de demissão anterior à admissão.");
  }

  const salarioBase = roundBRL(salario + mediaExtras);
  const regra = regras(input.motivo);
  const anos = anosCompletos(admissao, demissao);
  const diasAvisoCompleto = diasAvisoPrevio(anos);

  let diasAviso = 0;
  let avisoIndenizado = 0;
  let descontoAviso = 0;
  let fimProjetado = demissao;

  if (regra.avisoEmpregador && aviso === "indenizado") {
    diasAviso = diasAvisoCompleto;
    avisoIndenizado = roundBRL((salarioBase * diasAviso) / DIAS_MES_COMERCIAL);
    fimProjetado = addUtcDays(demissao, diasAviso);
  } else if (regra.avisoMeio && aviso === "indenizado") {
    diasAviso = Math.floor(diasAvisoCompleto / 2);
    avisoIndenizado = roundBRL((salarioBase * diasAvisoCompleto) / DIAS_MES_COMERCIAL / 2);
    fimProjetado = addUtcDays(demissao, diasAviso);
  } else if (regra.avisoPedido && aviso !== "trabalhado" && aviso !== "dispensado") {
    diasAviso = AVISO_PREVIO_BASE_DIAS;
    descontoAviso = roundBRL((salarioBase * diasAviso) / DIAS_MES_COMERCIAL);
  } else if (aviso === "trabalhado" && regra.avisoEmpregador) {
    diasAviso = diasAvisoCompleto;
    fimProjetado = demissao;
  }

  const diasSaldo = demissao.getUTCDate();
  const saldoSalario = roundBRL((salarioBase * diasSaldo) / DIAS_MES_COMERCIAL);

  const decimo = regra.decimo
    ? decimoProporcional(admissao, demissao, fimProjetado, salarioBase)
    : { valor: 0, avos: 0 };

  const feriasVencidas = roundBRL(
    ((salarioBase * DIAS_FERIAS_COMPLETAS) / DIAS_MES_COMERCIAL) * feriasVencidasQtd,
  );
  const tercoFeriasVencidas = roundBRL(feriasVencidas / 3);

  let avosFerias = 0;
  let feriasProporcionais = 0;
  let tercoFeriasProporcionais = 0;
  if (regra.feriasProp) {
    const inicioAquisitivo = inicioPeriodoAquisitivo(admissao, fimProjetado);
    avosFerias = Math.min(12, avosNoIntervalo(inicioAquisitivo, fimProjetado));
    feriasProporcionais = roundBRL((salarioBase * avosFerias) / 12);
    tercoFeriasProporcionais = roundBRL(feriasProporcionais / 3);
  }

  const mensal = roundBRL(saldoSalario + avisoIndenizado);
  const ferias = roundBRL(
    feriasVencidas + tercoFeriasVencidas + feriasProporcionais + tercoFeriasProporcionais,
  );
  const inssMensal = mensal > 0 ? calcularInss(mensal).desconto : 0;
  const inssFerias = ferias > 0 ? calcularInss(ferias).desconto : 0;
  const inssDecimo = decimo.valor > 0 ? calcularInss(decimo.valor).desconto : 0;
  const irrfMensal =
    mensal > 0
      ? calcularIrrf({ rendimentoTributavel: mensal, inss: inssMensal, dependentes }).imposto
      : 0;
  const irrfFerias =
    ferias > 0
      ? calcularIrrf({ rendimentoTributavel: ferias, inss: inssFerias, dependentes }).imposto
      : 0;
  const irrfDecimo =
    decimo.valor > 0
      ? calcularIrrf({
          rendimentoTributavel: decimo.valor,
          inss: inssDecimo,
          dependentes,
        }).imposto
      : 0;
  const inss = roundBRL(inssMensal + inssFerias + inssDecimo);
  const irrf = roundBRL(irrfMensal + irrfFerias + irrfDecimo);
  const verbasTributaveis = roundBRL(mensal + ferias + decimo.valor);

  const mesesFgts = Math.max(1, avosNoIntervalo(admissao, fimProjetado));
  const saldoFgts =
    input.saldoFgts ?? roundBRL(salarioBase * TABELA_FGTS_2026.aliquota * mesesFgts);
  const multaFgts = roundBRL(saldoFgts * regra.multa);
  const saqueFgts = roundBRL(saldoFgts * regra.saqueFgts);
  const depositoFgtsMes = roundBRL(saldoSalario * TABELA_FGTS_2026.aliquota);

  const bruto = roundBRL(verbasTributaveis + multaFgts);
  const descontos = roundBRL(inss + irrf + descontoAviso);
  const liquido = roundBRL(bruto - descontos);

  const memoria: LinhaMemoria[] = [
    { descricao: "Saldo de salário", valor: saldoSalario, detalhe: `${diasSaldo} dias` },
  ];
  if (avisoIndenizado > 0) {
    memoria.push({
      descricao: input.motivo === "acordo" ? "Aviso prévio indenizado (50%)" : "Aviso prévio indenizado",
      valor: avisoIndenizado,
      detalhe: `${diasAviso} dias`,
    });
  }
  if (descontoAviso > 0) {
    memoria.push({ descricao: "Desconto de aviso prévio não cumprido", valor: -descontoAviso });
  }
  if (decimo.valor > 0) {
    memoria.push({ descricao: "13º proporcional", valor: decimo.valor, detalhe: `${decimo.avos}/12` });
  }
  if (feriasVencidas > 0) {
    memoria.push(
      { descricao: "Férias vencidas", valor: feriasVencidas },
      { descricao: "1/3 férias vencidas", valor: tercoFeriasVencidas },
    );
  }
  if (feriasProporcionais > 0) {
    memoria.push(
      { descricao: "Férias proporcionais", valor: feriasProporcionais, detalhe: `${avosFerias}/12` },
      { descricao: "1/3 férias proporcionais", valor: tercoFeriasProporcionais },
    );
  }
  memoria.push(
    { descricao: "INSS", valor: -inss, detalhe: "Tabela INSS 2026" },
    { descricao: "IRRF", valor: -irrf, detalhe: "Tabela IRRF 2026" },
  );
  if (multaFgts > 0) {
    memoria.push({
      descricao: `Multa FGTS (${Math.round(regra.multa * 100)}%)`,
      valor: multaFgts,
    });
  }
  memoria.push({ descricao: "Líquido das verbas rescisórias", valor: liquido });

  return {
    motivo: input.motivo,
    dataAdmissao: formatIsoDate(admissao),
    dataDemissao: formatIsoDate(demissao),
    dataProjetada: formatIsoDate(fimProjetado),
    anosCompletos: anos,
    diasAviso,
    saldoSalario,
    avisoIndenizado,
    descontoAviso,
    decimoTerceiro: decimo.valor,
    avosDecimo: decimo.avos,
    feriasVencidas,
    tercoFeriasVencidas,
    feriasProporcionais,
    tercoFeriasProporcionais,
    avosFerias,
    baseInss: verbasTributaveis,
    inss,
    irrf,
    multaFgts,
    aliquotaMultaFgts: regra.multa,
    saqueFgts,
    depositoFgtsMes,
    bruto,
    descontos,
    liquido,
    memoria,
    disclaimer: DISCLAIMER_CALCULO,
  };
}

export function formatarResumoRescisao(result: RescisaoResult): string {
  const linhas = result.memoria
    .map((linha) => `${linha.descricao}: ${formatBRL(linha.valor)}`)
    .join("\n");
  return `Rescisão de contrato (${result.motivo})\n${linhas}\n\n${result.disclaimer}`;
}

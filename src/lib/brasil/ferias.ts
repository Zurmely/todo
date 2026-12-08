import {
  assertFiniteNonNegative,
  assertPositive,
  DISCLAIMER_CALCULO,
  formatBRL,
  roundBRL,
  type LinhaMemoria,
} from "./money";
import { calcularInss, calcularIrrf } from "./impostos";
import {
  DIAS_FERIAS_COMPLETAS,
  DIAS_MES_COMERCIAL,
  FRACAO_ABONO_PECUNIARIO,
} from "./tabelas";

export type FeriasInput = {
  salario: number;
  diasFerias?: number;
  abonoPecuniario?: boolean;
  mediaHorasExtras?: number;
  mediaAdicionais?: number;
  dependentes?: number;
  adiantarDecimoTerceiro?: boolean;
};

export type FeriasResult = {
  salarioBase: number;
  diasFerias: number;
  diasAbono: number;
  valorFerias: number;
  tercoConstitucional: number;
  abonoPecuniario: number;
  tercoAbono: number;
  decimoTerceiroAdiantado: number;
  baseInss: number;
  inss: number;
  irrf: number;
  inssDecimo: number;
  irrfDecimo: number;
  bruto: number;
  descontos: number;
  liquido: number;
  memoria: LinhaMemoria[];
  disclaimer: string;
};

export function calcularFerias(input: FeriasInput): FeriasResult {
  const salario = input.salario;
  const mediaExtras = input.mediaHorasExtras ?? 0;
  const mediaAdicionais = input.mediaAdicionais ?? 0;
  const dependentes = input.dependentes ?? 0;
  const diasFeriasInformados = input.diasFerias ?? DIAS_FERIAS_COMPLETAS;
  const querAbono = Boolean(input.abonoPecuniario);

  assertPositive(salario, "Salário");
  assertFiniteNonNegative(mediaExtras, "Média de horas extras");
  assertFiniteNonNegative(mediaAdicionais, "Média de adicionais");
  assertFiniteNonNegative(dependentes, "Dependentes");
  if (
    !Number.isInteger(diasFeriasInformados) ||
    diasFeriasInformados < 1 ||
    diasFeriasInformados > DIAS_FERIAS_COMPLETAS
  ) {
    throw new Error("Dias de férias inválidos (1 a 30).");
  }

  const salarioBase = roundBRL(salario + mediaExtras + mediaAdicionais);
  const diasAbono = querAbono
    ? Math.min(
        Math.floor(diasFeriasInformados * FRACAO_ABONO_PECUNIARIO),
        Math.floor(DIAS_FERIAS_COMPLETAS * FRACAO_ABONO_PECUNIARIO),
      )
    : 0;
  const diasGozo = diasFeriasInformados - diasAbono;

  const valorFerias = roundBRL((salarioBase * diasGozo) / DIAS_MES_COMERCIAL);
  const tercoConstitucional = roundBRL(valorFerias / 3);
  const abonoPecuniario = roundBRL((salarioBase * diasAbono) / DIAS_MES_COMERCIAL);
  const tercoAbono = roundBRL(abonoPecuniario / 3);
  const decimoTerceiroAdiantado = input.adiantarDecimoTerceiro ? roundBRL(salarioBase / 2) : 0;

  // Abono pecuniário e seu 1/3 são indenizatórios (isentos de INSS/IRRF).
  const baseInss = roundBRL(valorFerias + tercoConstitucional);
  const inss = calcularInss(baseInss).desconto;
  const irrf = calcularIrrf({
    rendimentoTributavel: baseInss,
    inss,
    dependentes,
  }).imposto;

  const inssDecimo = decimoTerceiroAdiantado > 0 ? calcularInss(decimoTerceiroAdiantado).desconto : 0;
  const irrfDecimo =
    decimoTerceiroAdiantado > 0
      ? calcularIrrf({
          rendimentoTributavel: decimoTerceiroAdiantado,
          inss: inssDecimo,
          dependentes,
        }).imposto
      : 0;

  const bruto = roundBRL(
    valorFerias + tercoConstitucional + abonoPecuniario + tercoAbono + decimoTerceiroAdiantado,
  );
  const descontos = roundBRL(inss + irrf + inssDecimo + irrfDecimo);
  const liquido = roundBRL(bruto - descontos);

  const memoria: LinhaMemoria[] = [
    { descricao: "Salário base (salário + médias)", valor: salarioBase },
    { descricao: `Férias (${diasGozo} dias)`, valor: valorFerias },
    { descricao: "1/3 constitucional", valor: tercoConstitucional },
  ];
  if (diasAbono > 0) {
    memoria.push(
      { descricao: `Abono pecuniário (${diasAbono} dias)`, valor: abonoPecuniario },
      { descricao: "1/3 do abono (indenizatório)", valor: tercoAbono },
    );
  }
  if (decimoTerceiroAdiantado > 0) {
    memoria.push({
      descricao: "Adiantamento de 13º (50%)",
      valor: decimoTerceiroAdiantado,
    });
  }
  memoria.push(
    { descricao: "INSS sobre férias + 1/3", valor: -inss, detalhe: "Tabela INSS 2026" },
    { descricao: "IRRF sobre férias + 1/3", valor: -irrf, detalhe: "Tabela IRRF 2026" },
  );
  if (decimoTerceiroAdiantado > 0) {
    memoria.push(
      { descricao: "INSS do adiantamento de 13º", valor: -inssDecimo },
      { descricao: "IRRF do adiantamento de 13º", valor: -irrfDecimo },
    );
  }
  memoria.push({ descricao: "Líquido", valor: liquido });

  return {
    salarioBase,
    diasFerias: diasGozo,
    diasAbono,
    valorFerias,
    tercoConstitucional,
    abonoPecuniario,
    tercoAbono,
    decimoTerceiroAdiantado,
    baseInss,
    inss,
    irrf,
    inssDecimo,
    irrfDecimo,
    bruto,
    descontos,
    liquido,
    memoria,
    disclaimer: DISCLAIMER_CALCULO,
  };
}

export function formatarResumoFerias(result: FeriasResult): string {
  const linhas = result.memoria
    .map((linha) => `${linha.descricao}: ${formatBRL(linha.valor)}`)
    .join("\n");
  return `Cálculo de férias (${result.memoria.length ? "tabelas 2026" : ""})\n${linhas}\n\n${result.disclaimer}`;
}

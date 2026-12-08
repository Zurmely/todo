/**
 * Tabelas trabalhistas e tributárias versionadas — competência 2026.
 *
 * Um único módulo para INSS, IRRF e FGTS (e anexos do Simples) para que
 * as calculadoras CLT, férias, rescisão, salário líquido e FGTS não
 * espalhem constantes hardcoded.
 *
 * Fontes (não chamar APIs governamentais em runtime):
 * - INSS: Portaria Interministerial MPS/MF nº 13, de 9 de janeiro de 2026
 *   (DOU 12/01/2026). Tabela de empregado/doméstico/avulso a partir da
 *   competência janeiro/2026. Conferida em
 *   https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal
 * - IRRF: tabela progressiva mensal da Lei nº 15.191/2025 (a partir de
 *   jan/2026) e redução da Lei nº 15.270/2025. Conferida em
 *   https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026
 * - FGTS: Lei nº 8.036/1990, arts. 13, 15 e 18 (alíquota 8%, aprendiz 2%,
 *   multa 40% / 20%; juros de 3% a.a.). Saque-aniversário: anexo da Lei
 *   8.036 (Lei 13.446/2017).
 * - Simples Nacional: LC 123/2006, Anexos I–V na redação da LC 155/2016
 *   (vigência 01/01/2018). LC 214/2025 altera a partilha a partir de 2027;
 *   em 2026 as alíquotas nominais abaixo permanecem.
 */

export const ANO_TABELA = 2026 as const;

export type FaixaInss = {
  /** Inclusive upper bound of the bracket, in BRL. */
  ate: number;
  aliquota: number;
};

export type TabelaInss = {
  ano: typeof ANO_TABELA;
  fonte: string;
  salarioMinimo: number;
  teto: number;
  faixas: readonly FaixaInss[];
};

/**
 * INSS 2026 — empregado, empregado doméstico e trabalhador avulso.
 * Alíquotas progressivas por faixa (não cumulativas sobre o salário cheio).
 *
 * | Salário de contribuição     | Alíquota |
 * | até R$ 1.621,00             | 7,5%     |
 * | R$ 1.621,01 a R$ 2.902,84   | 9%       |
 * | R$ 2.902,85 a R$ 4.354,27   | 12%      |
 * | R$ 4.354,28 a R$ 8.475,55   | 14%      |
 *
 * Teto do salário de contribuição: R$ 8.475,55.
 * Desconto máximo do empregado: R$ 988,09.
 */
export const TABELA_INSS_2026: TabelaInss = {
  ano: ANO_TABELA,
  fonte: "Portaria Interministerial MPS/MF nº 13/2026",
  salarioMinimo: 1621.0,
  teto: 8475.55,
  faixas: [
    { ate: 1621.0, aliquota: 0.075 },
    { ate: 2902.84, aliquota: 0.09 },
    { ate: 4354.27, aliquota: 0.12 },
    { ate: 8475.55, aliquota: 0.14 },
  ],
};

export type FaixaIrrf = {
  ate: number;
  aliquota: number;
  deducao: number;
};

export type TabelaIrrf = {
  ano: typeof ANO_TABELA;
  fonte: string;
  faixas: readonly FaixaIrrf[];
  deducaoDependente: number;
  descontoSimplificado: number;
  reducao: {
    /** Rendimentos tributáveis até este valor: IR mensal zerado. */
    ateIsento: number;
    tetoReducaoIsento: number;
    ateLinear: number;
    interceptoLinear: number;
    coeficienteLinear: number;
  };
};

/**
 * IRRF mensal 2026.
 *
 * Tabela progressiva (Lei 15.191/2025):
 * | Base de cálculo              | Alíquota | Parcela a deduzir |
 * | até R$ 2.428,80              | 0%       | R$ 0,00           |
 * | R$ 2.428,81 a R$ 2.826,65    | 7,5%     | R$ 182,16         |
 * | R$ 2.826,66 a R$ 3.751,05    | 15%      | R$ 394,16         |
 * | R$ 3.751,06 a R$ 4.664,68    | 22,5%    | R$ 675,49         |
 * | acima de R$ 4.664,68         | 27,5%    | R$ 908,73         |
 *
 * Dedução mensal por dependente: R$ 189,59.
 * Desconto simplificado (substitui deduções legais quando mais vantajoso): R$ 607,20.
 *
 * Redução Lei 15.270/2025 (sobre rendimentos tributáveis sujeitos à incidência mensal):
 * | até R$ 5.000,00                 | até R$ 312,89 (zera o imposto)                         |
 * | R$ 5.000,01 a R$ 7.350,00       | R$ 978,62 − (0,133145 × rendimento)                    |
 * | acima de R$ 7.350,00            | sem redução                                            |
 */
export const TABELA_IRRF_2026: TabelaIrrf = {
  ano: ANO_TABELA,
  fonte: "Lei nº 15.191/2025 e Lei nº 15.270/2025",
  faixas: [
    { ate: 2428.8, aliquota: 0, deducao: 0 },
    { ate: 2826.65, aliquota: 0.075, deducao: 182.16 },
    { ate: 3751.05, aliquota: 0.15, deducao: 394.16 },
    { ate: 4664.68, aliquota: 0.225, deducao: 675.49 },
    { ate: Number.POSITIVE_INFINITY, aliquota: 0.275, deducao: 908.73 },
  ],
  deducaoDependente: 189.59,
  descontoSimplificado: 607.2,
  reducao: {
    ateIsento: 5000,
    tetoReducaoIsento: 312.89,
    ateLinear: 7350,
    interceptoLinear: 978.62,
    coeficienteLinear: 0.133145,
  },
};

export type TabelaFgts = {
  ano: typeof ANO_TABELA;
  fonte: string;
  aliquota: number;
  aliquotaAprendiz: number;
  multaSemJustaCausa: number;
  multaAcordo: number;
  jurosAnuais: number;
  /** Default TR used in projections when the caller does not pass a rate. */
  trMensalPadrao: number;
  saqueAniversario: readonly {
    ate: number;
    aliquota: number;
    parcelaAdicional: number;
  }[];
};

/**
 * FGTS 2026 (regras da Lei 8.036/1990; alíquotas não mudaram em 2026).
 *
 * Depósito: 8% da remuneração (2% aprendiz).
 * Multa rescisória: 40% na dispensa sem justa causa; 20% em acordo (CLT
 * art. 484-A), culpa recíproca ou força maior.
 * Juros da conta vinculada: 3% a.a. (art. 13). TR não é projetada por
 * default (trMensalPadrao = 0) — a simulação diária da TR está fora do escopo.
 *
 * Saque-aniversário (anexo da Lei 8.036):
 * | Saldo                         | Alíquota | Parcela adicional |
 * | até R$ 500,00                 | 50%      | R$ 0,00           |
 * | R$ 500,01 a R$ 1.000,00       | 40%      | R$ 50,00          |
 * | R$ 1.000,01 a R$ 5.000,00     | 30%      | R$ 150,00         |
 * | R$ 5.000,01 a R$ 10.000,00    | 20%      | R$ 650,00         |
 * | R$ 10.000,01 a R$ 15.000,00   | 15%      | R$ 1.150,00       |
 * | R$ 15.000,01 a R$ 20.000,00   | 10%      | R$ 1.900,00       |
 * | acima de R$ 20.000,00         | 5%       | R$ 2.900,00       |
 */
export const TABELA_FGTS_2026: TabelaFgts = {
  ano: ANO_TABELA,
  fonte: "Lei nº 8.036/1990",
  aliquota: 0.08,
  aliquotaAprendiz: 0.02,
  multaSemJustaCausa: 0.4,
  multaAcordo: 0.2,
  jurosAnuais: 0.03,
  trMensalPadrao: 0,
  saqueAniversario: [
    { ate: 500, aliquota: 0.5, parcelaAdicional: 0 },
    { ate: 1000, aliquota: 0.4, parcelaAdicional: 50 },
    { ate: 5000, aliquota: 0.3, parcelaAdicional: 150 },
    { ate: 10000, aliquota: 0.2, parcelaAdicional: 650 },
    { ate: 15000, aliquota: 0.15, parcelaAdicional: 1150 },
    { ate: 20000, aliquota: 0.1, parcelaAdicional: 1900 },
    { ate: Number.POSITIVE_INFINITY, aliquota: 0.05, parcelaAdicional: 2900 },
  ],
};

export const ALIQUOTA_VALE_TRANSPORTE = 0.06;
export const HORAS_MENSAIS_CLT = 220;
export const ADICIONAL_HORA_EXTRA_50 = 0.5;
export const ADICIONAL_HORA_EXTRA_100 = 1;
export const ADICIONAL_NOTURNO = 0.2;
/** Hora noturna urbana reduzida: 52 min 30 s (CLT art. 73 § 1º). */
export const MINUTOS_HORA_NOTURNA = 52.5;
export const AVOS_DECIMO_TERCEIRO = 12;
export const DIAS_MES_COMERCIAL = 30;
export const DIAS_FERIAS_COMPLETAS = 30;
export const FRACAO_ABONO_PECUNIARIO = 1 / 3;
export const AVISO_PREVIO_BASE_DIAS = 30;
export const AVISO_PREVIO_DIAS_POR_ANO = 3;
export const AVISO_PREVIO_MAX_DIAS = 90;
export const FATOR_R_ANEXO_III = 0.28;
export const LIMITE_RBT12_SIMPLES = 4_800_000;

export type AnexoSimples = "I" | "II" | "III" | "IV" | "V";

export type FaixaSimples = {
  ate: number;
  aliquota: number;
  parcelaDeduzir: number;
};

export type TabelaSimples = {
  ano: typeof ANO_TABELA;
  fonte: string;
  limiteRbt12: number;
  anexos: Record<AnexoSimples, readonly FaixaSimples[]>;
};

/**
 * Simples Nacional 2026 — alíquota nominal e parcela a deduzir por anexo.
 * Alíquota efetiva = (RBT12 × alíquota − parcela a deduzir) / RBT12.
 * DAS estimado = receita do mês × alíquota efetiva.
 *
 * Faixas de RBT12 (iguais nos cinco anexos):
 * 1ª até 180 mil; 2ª 180.000,01–360 mil; 3ª 360.000,01–720 mil;
 * 4ª 720.000,01–1,8 mi; 5ª 1.800.000,01–3,6 mi; 6ª 3.600.000,01–4,8 mi.
 *
 * | Faixa | I              | II             | III            | IV             | V              |
 * | 1ª    | 4,00% − 0      | 4,50% − 0      | 6,00% − 0      | 4,50% − 0      | 15,50% − 0     |
 * | 2ª    | 7,30% − 5.940  | 7,80% − 5.940  | 11,20% − 9.360 | 9,00% − 8.100  | 18,00% − 4.500 |
 * | 3ª    | 9,50% − 13.860 | 10,00% − 13.860| 13,50% − 17.640| 10,20% − 12.420| 19,50% − 9.900 |
 * | 4ª    | 10,70% − 22.500| 11,20% − 22.500| 16,00% − 35.640| 14,00% − 39.780| 20,50% − 17.100|
 * | 5ª    | 14,30% − 87.300| 14,70% − 85.500| 21,00% − 125.640| 22,00% − 183.780| 23,00% − 62.100|
 * | 6ª    | 19,00% − 378.000| 30,00% − 720.000| 33,00% − 648.000| 33,00% − 828.000| 30,50% − 540.000|
 */
export const TABELA_SIMPLES_2026: TabelaSimples = {
  ano: ANO_TABELA,
  fonte: "LC 123/2006, Anexos I–V (LC 155/2016), vigência 2026",
  limiteRbt12: LIMITE_RBT12_SIMPLES,
  anexos: {
    I: [
      { ate: 180_000, aliquota: 0.04, parcelaDeduzir: 0 },
      { ate: 360_000, aliquota: 0.073, parcelaDeduzir: 5940 },
      { ate: 720_000, aliquota: 0.095, parcelaDeduzir: 13860 },
      { ate: 1_800_000, aliquota: 0.107, parcelaDeduzir: 22500 },
      { ate: 3_600_000, aliquota: 0.143, parcelaDeduzir: 87300 },
      { ate: 4_800_000, aliquota: 0.19, parcelaDeduzir: 378000 },
    ],
    II: [
      { ate: 180_000, aliquota: 0.045, parcelaDeduzir: 0 },
      { ate: 360_000, aliquota: 0.078, parcelaDeduzir: 5940 },
      { ate: 720_000, aliquota: 0.1, parcelaDeduzir: 13860 },
      { ate: 1_800_000, aliquota: 0.112, parcelaDeduzir: 22500 },
      { ate: 3_600_000, aliquota: 0.147, parcelaDeduzir: 85500 },
      { ate: 4_800_000, aliquota: 0.3, parcelaDeduzir: 720000 },
    ],
    III: [
      { ate: 180_000, aliquota: 0.06, parcelaDeduzir: 0 },
      { ate: 360_000, aliquota: 0.112, parcelaDeduzir: 9360 },
      { ate: 720_000, aliquota: 0.135, parcelaDeduzir: 17640 },
      { ate: 1_800_000, aliquota: 0.16, parcelaDeduzir: 35640 },
      { ate: 3_600_000, aliquota: 0.21, parcelaDeduzir: 125640 },
      { ate: 4_800_000, aliquota: 0.33, parcelaDeduzir: 648000 },
    ],
    IV: [
      { ate: 180_000, aliquota: 0.045, parcelaDeduzir: 0 },
      { ate: 360_000, aliquota: 0.09, parcelaDeduzir: 8100 },
      { ate: 720_000, aliquota: 0.102, parcelaDeduzir: 12420 },
      { ate: 1_800_000, aliquota: 0.14, parcelaDeduzir: 39780 },
      { ate: 3_600_000, aliquota: 0.22, parcelaDeduzir: 183780 },
      { ate: 4_800_000, aliquota: 0.33, parcelaDeduzir: 828000 },
    ],
    V: [
      { ate: 180_000, aliquota: 0.155, parcelaDeduzir: 0 },
      { ate: 360_000, aliquota: 0.18, parcelaDeduzir: 4500 },
      { ate: 720_000, aliquota: 0.195, parcelaDeduzir: 9900 },
      { ate: 1_800_000, aliquota: 0.205, parcelaDeduzir: 17100 },
      { ate: 3_600_000, aliquota: 0.23, parcelaDeduzir: 62100 },
      { ate: 4_800_000, aliquota: 0.305, parcelaDeduzir: 540000 },
    ],
  },
};

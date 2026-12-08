import { onlyDigits } from "./mod";

export type SocioInput = {
  nome: string;
  cpf?: string;
  quotas: number;
  percentual?: number;
};

export type ContratoSocialInput = {
  razaoSocial: string;
  cnpj?: string;
  socios: SocioInput[];
  capital: number | string;
  endereco: string;
  cidade?: string;
  uf?: string;
  objetoSocial?: string;
};

export const CONTRATO_SOCIAL_DISCLAIMER =
  "MODELO EDUCACIONAL. Este texto é um gabarito para testes de software e estudo. " +
  "Não é assessoria jurídica, não registra junta comercial, não tem fé pública e " +
  "não substitui advogado ou contador. Não serve, por si, como contrato válido.";

function formatCnpjVisual(cnpj: string | undefined): string {
  if (!cnpj?.trim()) return "[CNPJ]";
  const d = onlyDigits(cnpj);
  if (d.length !== 14) return cnpj.trim();
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
}

function formatCpfVisual(cpf: string | undefined): string {
  if (!cpf?.trim()) return "[CPF]";
  const d = onlyDigits(cpf);
  if (d.length !== 11) return cpf.trim();
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

function formatMoneyBr(value: number | string): string {
  const n = typeof value === "number" ? value : Number(String(value).replace(/\./g, "").replace(",", "."));
  if (!Number.isFinite(n)) return "[CAPITAL SOCIAL]";
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function placeholder(value: string | undefined, label: string): string {
  const v = value?.trim();
  return v ? v : `[${label}]`;
}

function socioPercentual(socio: SocioInput, totalQuotas: number): number {
  if (typeof socio.percentual === "number" && Number.isFinite(socio.percentual)) {
    return socio.percentual;
  }
  if (totalQuotas <= 0) return 0;
  return (socio.quotas / totalQuotas) * 100;
}

function renderSocios(socios: SocioInput[], totalQuotas: number, md: boolean): string {
  const rows = (socios.length ? socios : [{ nome: "", quotas: 0 }]).map((s, i) => {
    const pct = socioPercentual(s, totalQuotas).toFixed(2).replace(".", ",");
    const nome = placeholder(s.nome, `SÓCIO ${i + 1}`);
    const cpf = formatCpfVisual(s.cpf);
    const quotas = Number.isFinite(s.quotas) ? String(s.quotas) : "[QUOTAS]";
    if (md) {
      return `| ${i + 1} | ${nome} | ${cpf} | ${quotas} | ${pct}% |`;
    }
    return `${i + 1}. ${nome}, CPF ${cpf}, ${quotas} quotas (${pct}%).`;
  });
  if (md) {
    return [
      "| # | Sócio | CPF | Quotas | Participação |",
      "| - | ----- | --- | ------ | ------------ |",
      ...rows,
    ].join("\n");
  }
  return rows.join("\n");
}

export function renderContratoSocial(
  input: ContratoSocialInput,
  format: "md" | "txt" = "md",
): string {
  const razao = placeholder(input.razaoSocial, "RAZÃO SOCIAL");
  const cnpj = formatCnpjVisual(input.cnpj);
  const capital = formatMoneyBr(input.capital);
  const endereco = placeholder(input.endereco, "ENDEREÇO DA SEDE");
  const cidade = placeholder(input.cidade, "CIDADE");
  const uf = placeholder(input.uf, "UF");
  const objeto = placeholder(
    input.objetoSocial,
    "OBJETO SOCIAL — descreva as atividades da sociedade",
  );
  const socios = input.socios ?? [];
  const totalQuotas = socios.reduce((acc, s) => acc + (Number(s.quotas) || 0), 0);
  const md = format === "md";
  const h = (n: number, t: string) => (md ? `${"#".repeat(n)} ${t}` : t.toUpperCase());
  const bold = (t: string) => (md ? `**${t}**` : t);

  const body = [
    h(1, `Contrato social de ${razao}`),
    "",
    bold(CONTRATO_SOCIAL_DISCLAIMER),
    "",
    h(2, "Cláusula 1 — Da denominação"),
    `A sociedade gira sob a denominação ${bold(razao)}, CNPJ ${bold(cnpj)}, neste ato representada nos termos deste modelo educacional.`,
    "",
    h(2, "Cláusula 2 — Da sede"),
    `A sede da sociedade situa-se em ${bold(endereco)}, ${bold(cidade)}/${bold(uf)}.`,
    "",
    h(2, "Cláusula 3 — Do objeto"),
    objeto,
    "",
    h(2, "Cláusula 4 — Do capital social"),
    `O capital social é de ${bold(capital)}, dividido em ${bold(String(totalQuotas || "[QUOTAS]"))} quotas, assim subscritas:`,
    "",
    renderSocios(socios, totalQuotas, md),
    "",
    h(2, "Cláusula 5 — Da responsabilidade"),
    "A responsabilidade de cada sócio é restrita ao valor de suas quotas, observadas as normas do Código Civil aplicáveis a sociedades limitadas. Este parágrafo é texto-modelo.",
    "",
    h(2, "Cláusula 6 — Da administração"),
    "A sociedade será administrada pelo(s) sócio(s) indicado(s) em quadro próprio, com os poderes de gestão ordinária. [ADMINISTRADOR]",
    "",
    h(2, "Cláusula 7 — Do foro"),
    `Fica eleito o foro da comarca de ${bold(cidade)}/${bold(uf)} para dirimir questões oriundas deste instrumento-modelo.`,
    "",
    h(2, "Encerramento"),
    `${cidade}/${uf}, [DATA].`,
    "",
    "[ASSINATURA DOS SÓCIOS — sem ICP-Brasil, sem reconhecimento de firma]",
    "",
    bold("Não registrar na Junta Comercial. Não assinar como documento definitivo."),
  ];

  return body.join(md ? "\n" : "\n");
}

export function contratoSocialFilename(razaoSocial: string, format: "md" | "txt" = "md"): string {
  const slug =
    (razaoSocial || "contrato-social")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "contrato-social";
  return `${slug}.${format}`;
}

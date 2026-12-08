import { mod11Nfe, onlyDigits } from "./mod";

export const UF_IBGE: Record<string, string> = {
  "11": "Rondônia",
  "12": "Acre",
  "13": "Amazonas",
  "14": "Roraima",
  "15": "Pará",
  "16": "Amapá",
  "17": "Tocantins",
  "21": "Maranhão",
  "22": "Piauí",
  "23": "Ceará",
  "24": "Rio Grande do Norte",
  "25": "Paraíba",
  "26": "Pernambuco",
  "27": "Alagoas",
  "28": "Sergipe",
  "29": "Bahia",
  "31": "Minas Gerais",
  "32": "Espírito Santo",
  "33": "Rio de Janeiro",
  "35": "São Paulo",
  "41": "Paraná",
  "42": "Santa Catarina",
  "43": "Rio Grande do Sul",
  "50": "Mato Grosso do Sul",
  "51": "Mato Grosso",
  "52": "Goiás",
  "53": "Distrito Federal",
};

export const NFE_MODELOS: Record<string, string> = {
  "55": "NF-e",
  "65": "NFC-e",
  "57": "CT-e",
  "67": "CT-e OS",
  "58": "MDF-e",
};

export type NfeChaveCampos = {
  uf: string;
  ufNome: string;
  aamm: string;
  ano: string;
  mes: string;
  cnpj: string;
  cnpjMascarado: string;
  modelo: string;
  modeloNome: string;
  serie: string;
  numero: string;
  tipoEmissao: string;
  codigoNumerico: string;
  dv: string;
};

export type NfeOk = { ok: true; chave: string; chaveMascarada: string; campos: NfeChaveCampos };
export type NfeErr = {
  ok: false;
  error: "tamanho" | "nao-digito" | "dv" | "uf";
  message: string;
};
export type NfeResult = NfeOk | NfeErr;

function maskCnpjVisual(cnpj: string): string {
  const d = onlyDigits(cnpj);
  if (d.length !== 14) return cnpj;
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
}

export function formatNfeChave(chave: string): string {
  const d = onlyDigits(chave);
  return d.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function nfeDv(chave43: string): number {
  const d = onlyDigits(chave43);
  if (d.length !== 43) throw new Error("Base da chave NF-e deve ter 43 dígitos.");
  return mod11Nfe(d);
}

export function validateNfeChave(input: string): NfeResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { ok: false, error: "tamanho", message: "Informe a chave de acesso da NF-e." };
  }
  if (/\D/.test(trimmed.replace(/\s+/g, ""))) {
    const compact = trimmed.replace(/\s+/g, "");
    if (/\D/.test(compact)) {
      return { ok: false, error: "nao-digito", message: "A chave de NF-e deve conter apenas dígitos." };
    }
  }
  const d = onlyDigits(trimmed);
  if (d.length !== 44) {
    return {
      ok: false,
      error: "tamanho",
      message: `A chave de NF-e deve ter 44 dígitos (recebido: ${d.length}).`,
    };
  }

  const uf = d.slice(0, 2);
  const ufNome = UF_IBGE[uf];
  if (!ufNome) {
    return { ok: false, error: "uf", message: `Código de UF IBGE inválido: ${uf}.` };
  }

  const base = d.slice(0, 43);
  const dv = d[43]!;
  const esperado = nfeDv(base);
  if (esperado !== Number(dv)) {
    return {
      ok: false,
      error: "dv",
      message: `Dígito verificador inválido (esperado ${esperado}).`,
    };
  }

  const aamm = d.slice(2, 6);
  const modelo = d.slice(20, 22);
  const campos: NfeChaveCampos = {
    uf,
    ufNome,
    aamm,
    ano: aamm.slice(0, 2),
    mes: aamm.slice(2, 4),
    cnpj: d.slice(6, 20),
    cnpjMascarado: maskCnpjVisual(d.slice(6, 20)),
    modelo,
    modeloNome: NFE_MODELOS[modelo] ?? `Modelo ${modelo}`,
    serie: d.slice(22, 25),
    numero: String(Number(d.slice(25, 34))),
    tipoEmissao: d.slice(34, 35),
    codigoNumerico: d.slice(35, 43),
    dv,
  };

  return {
    ok: true,
    chave: d,
    chaveMascarada: formatNfeChave(d),
    campos,
  };
}

export function buildNfeChave(campos: {
  uf: string;
  aamm: string;
  cnpj: string;
  modelo: string;
  serie: string;
  numero: string;
  tipoEmissao: string;
  codigoNumerico: string;
}): string {
  const uf = onlyDigits(campos.uf).padStart(2, "0").slice(-2);
  const aamm = onlyDigits(campos.aamm).padStart(4, "0").slice(-4);
  const cnpj = onlyDigits(campos.cnpj).padStart(14, "0").slice(-14);
  const modelo = onlyDigits(campos.modelo).padStart(2, "0").slice(-2);
  const serie = onlyDigits(campos.serie).padStart(3, "0").slice(-3);
  const numero = onlyDigits(campos.numero).padStart(9, "0").slice(-9);
  const tipo = onlyDigits(campos.tipoEmissao).slice(0, 1) || "1";
  const cnf = onlyDigits(campos.codigoNumerico).padStart(8, "0").slice(-8);
  const base = `${uf}${aamm}${cnpj}${modelo}${serie}${numero}${tipo}${cnf}`;
  return `${base}${nfeDv(base)}`;
}

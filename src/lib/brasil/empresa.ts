import { formatCnpj, generateCnpj } from "./cnpj";
import { randomChoice, randomDigits, randomInt } from "./digits";
import { formatIe, generateIe, type Uf, UF_NAMES, UFS } from "./ie";

export type Socio = {
  nome: string;
  qualificacao: "Sócio-Administrador" | "Sócio";
};

export type Empresa = {
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  inscricaoEstadual: string;
  uf: Uf;
  ufNome: string;
  cep: string;
  logradouro: string;
  numero: string;
  bairro: string;
  cidade: string;
  socios: Socio[];
  email: string;
  telefone: string;
  abertura: string;
};

export type GenerateEmpresaOptions = {
  uf?: Uf;
  masked?: boolean;
};

const RAMOS = ["Comércio", "Indústria", "Serviços", "Consultoria", "Alimentos", "Logística", "Tecnologia"] as const;
const FORMAS = ["Ltda", "S.A.", "ME", "EPP"] as const;
const NUCLEOS = [
  "Aurora", "Horizonte", "Atlas", "Norte", "Pampas", "Verde", "Litoral", "Planalto",
  "Cerrado", "Iguaçu", "Amazonas", "Sertão", "Minas", "Carioca", "Paulista",
] as const;
const LOGRADOUROS = [
  "Rua das Palmeiras", "Avenida Brasil", "Rua XV de Novembro", "Avenida Getúlio Vargas",
  "Rua das Acácias", "Travessa do Comércio", "Avenida Independência", "Rua São João",
] as const;
const BAIRROS = ["Centro", "Jardim América", "Industrial", "Vila Nova", "Boa Vista", "São José"] as const;
const PRENOMES = ["Ana", "Bruno", "Carla", "Diego", "Elisa", "Fábio", "Helena", "Igor", "Julia", "Lucas"] as const;
const SOBRENOMES = ["Almeida", "Barbosa", "Cardoso", "Dias", "Fernandes", "Gomes", "Lima", "Mendes", "Nunes", "Rocha"] as const;

const CIDADES: Record<Uf, readonly string[]> = {
  AC: ["Rio Branco"],
  AL: ["Maceió"],
  AM: ["Manaus"],
  AP: ["Macapá"],
  BA: ["Salvador", "Feira de Santana"],
  CE: ["Fortaleza"],
  DF: ["Brasília"],
  ES: ["Vitória", "Vila Velha"],
  GO: ["Goiânia", "Anápolis"],
  MA: ["São Luís"],
  MG: ["Belo Horizonte", "Uberlândia"],
  MS: ["Campo Grande"],
  MT: ["Cuiabá"],
  PA: ["Belém"],
  PB: ["João Pessoa"],
  PE: ["Recife"],
  PI: ["Teresina"],
  PR: ["Curitiba", "Londrina"],
  RJ: ["Rio de Janeiro", "Niterói"],
  RN: ["Natal"],
  RO: ["Porto Velho"],
  RR: ["Boa Vista"],
  RS: ["Porto Alegre", "Caxias do Sul"],
  SC: ["Florianópolis", "Joinville"],
  SE: ["Aracaju"],
  SP: ["São Paulo", "Campinas", "Santos"],
  TO: ["Palmas"],
};

/** Approximate IBGE CEP ranges used only to format fictional test CEPs. */
const CEP_RANGES: Record<Uf, readonly [number, number]> = {
  AC: [69_900_000, 69_999_999],
  AL: [57_000_000, 57_999_999],
  AM: [69_000_000, 69_299_999],
  AP: [68_900_000, 68_999_999],
  BA: [40_000_000, 48_999_999],
  CE: [60_000_000, 63_999_999],
  DF: [70_000_000, 72_799_999],
  ES: [29_000_000, 29_999_999],
  GO: [74_000_000, 76_799_999],
  MA: [65_000_000, 65_999_999],
  MG: [30_000_000, 39_999_999],
  MS: [79_000_000, 79_999_999],
  MT: [78_000_000, 78_899_999],
  PA: [66_000_000, 68_899_999],
  PB: [58_000_000, 58_999_999],
  PE: [50_000_000, 56_999_999],
  PI: [64_000_000, 64_999_999],
  PR: [80_000_000, 87_999_999],
  RJ: [20_000_000, 28_999_999],
  RN: [59_000_000, 59_999_999],
  RO: [76_800_000, 76_999_999],
  RR: [69_300_000, 69_399_999],
  RS: [90_000_000, 99_999_999],
  SC: [88_000_000, 89_999_999],
  SE: [49_000_000, 49_999_999],
  SP: [1_000_000, 19_999_999],
  TO: [77_000_000, 77_999_999],
};

function formatCep(uf: Uf): string {
  const [min, max] = CEP_RANGES[uf];
  const n = min + randomInt(max - min + 1);
  const raw = String(n).padStart(8, "0");
  return `${raw.slice(0, 5)}-${raw.slice(5)}`;
}

function pessoa(): string {
  return `${randomChoice(PRENOMES)} ${randomChoice(SOBRENOMES)} ${randomChoice(SOBRENOMES)}`;
}

function slug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 18);
}

function randomDateIso(): string {
  const start = Date.UTC(2008, 0, 1);
  const end = Date.UTC(2024, 11, 31);
  const ts = start + randomInt(end - start);
  return new Date(ts).toISOString().slice(0, 10);
}

export function generateEmpresa(options: GenerateEmpresaOptions = {}): Empresa {
  const uf = options.uf ?? randomChoice(UFS);
  const masked = options.masked ?? true;
  const nucleo = randomChoice(NUCLEOS);
  const ramo = randomChoice(RAMOS);
  const forma = randomChoice(FORMAS);
  const razaoSocial = `${nucleo} ${ramo} ${forma}`;
  const nomeFantasia = `${nucleo} ${ramo}`;
  const cnpjRaw = generateCnpj({ alphanumeric: false });
  const ieRaw = generateIe(uf);
  const nSocios = 1 + randomInt(2);
  const socios: Socio[] = Array.from({ length: nSocios }, (_, i) => ({
    nome: pessoa(),
    qualificacao: i === 0 ? "Sócio-Administrador" : "Sócio",
  }));
  const domain = `${slug(nucleo)}${randomDigits(2)}.com.br`;

  return {
    razaoSocial,
    nomeFantasia,
    cnpj: masked ? formatCnpj(cnpjRaw) : cnpjRaw,
    inscricaoEstadual: masked ? formatIe(uf, ieRaw) : ieRaw,
    uf,
    ufNome: UF_NAMES[uf],
    cep: formatCep(uf),
    logradouro: randomChoice(LOGRADOUROS),
    numero: String(1 + randomInt(2999)),
    bairro: randomChoice(BAIRROS),
    cidade: randomChoice(CIDADES[uf]),
    socios,
    email: `contato@${domain}`,
    telefone: `(${randomDigits(2)}) 9${randomDigits(4)}-${randomDigits(4)}`,
    abertura: randomDateIso(),
  };
}

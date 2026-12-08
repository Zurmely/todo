import { onlyDigits } from "./mod";

export type CepAddress = {
  cep: string;
  cepMascarado: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
};

export type CepLookup =
  | { found: true; address: CepAddress }
  | { found: false; message: string };

/**
 * Tiny offline dataset for UX demos and person/company generators.
 * Not the official DNE. No ViaCEP token, no Correios scrape, no fetch.
 */
export const MOCK_CEPS: Readonly<Record<string, Omit<CepAddress, "cep" | "cepMascarado">>> = {
  "01001000": {
    logradouro: "Praça da Sé",
    bairro: "Sé",
    localidade: "São Paulo",
    uf: "SP",
  },
  "01310100": {
    logradouro: "Avenida Paulista",
    bairro: "Bela Vista",
    localidade: "São Paulo",
    uf: "SP",
  },
  "20040020": {
    logradouro: "Avenida Rio Branco",
    bairro: "Centro",
    localidade: "Rio de Janeiro",
    uf: "RJ",
  },
  "70040902": {
    logradouro: "SBN Quadra 1",
    bairro: "Asa Norte",
    localidade: "Brasília",
    uf: "DF",
  },
  "30130010": {
    logradouro: "Avenida Afonso Pena",
    bairro: "Centro",
    localidade: "Belo Horizonte",
    uf: "MG",
  },
  "80010010": {
    logradouro: "Rua XV de Novembro",
    bairro: "Centro",
    localidade: "Curitiba",
    uf: "PR",
  },
  "40020000": {
    logradouro: "Avenida Sete de Setembro",
    bairro: "Centro",
    localidade: "Salvador",
    uf: "BA",
  },
  "50030230": {
    logradouro: "Avenida Alfredo Lisboa",
    bairro: "Recife Antigo",
    localidade: "Recife",
    uf: "PE",
  },
  "90010270": {
    logradouro: "Rua dos Andradas",
    bairro: "Centro Histórico",
    localidade: "Porto Alegre",
    uf: "RS",
  },
  "60160230": {
    logradouro: "Avenida Dom Luís",
    bairro: "Aldeota",
    localidade: "Fortaleza",
    uf: "CE",
  },
};

export const CEP_FALLBACK_MESSAGE =
  "CEP não encontrado no dataset local. Informe o logradouro.";

export function onlyCepDigits(input: string): string {
  return onlyDigits(input).slice(0, 8);
}

export function formatCep(input: string): string {
  const d = onlyCepDigits(input);
  if (d.length <= 5) return d;
  return `${d.slice(0, 5)}-${d.slice(5)}`;
}

export function isValidCepFormat(input: string): boolean {
  return onlyCepDigits(input).length === 8;
}

function toAddress(cep: string, row: Omit<CepAddress, "cep" | "cepMascarado">): CepAddress {
  return {
    cep,
    cepMascarado: formatCep(cep),
    ...row,
  };
}

/**
 * Client-only mock lookup. Never hits Correios, ViaCEP, or any secret API.
 * Unknown-but-well-formed CEPs return a fallback asking for the street.
 */
export function lookupCep(input: string): CepLookup {
  if (!isValidCepFormat(input)) {
    return { found: false, message: "CEP deve ter 8 dígitos (formato 00000-000)." };
  }
  const cep = onlyCepDigits(input);
  const row = MOCK_CEPS[cep];
  if (!row) return { found: false, message: CEP_FALLBACK_MESSAGE };
  return { found: true, address: toAddress(cep, row) };
}

/** Formatted CEP plus mock address when present — for person/company generators. */
export function cepForGenerator(input: string): { cepMascarado: string; address: CepAddress | null } {
  const cepMascarado = isValidCepFormat(input) ? formatCep(input) : formatCep(input);
  const looked = lookupCep(input);
  return {
    cepMascarado,
    address: looked.found ? looked.address : null,
  };
}

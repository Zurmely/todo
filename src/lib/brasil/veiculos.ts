import {
  AVISO_DADOS_FICTICIOS as AVISO_PLACA,
  generatePlaca,
  type GeneratePlacaOptions,
  type PlacaFormat,
  type Uf,
  ufFromPlaca,
} from "./placa";
import { pick, randomInt, type Rng } from "./random";
import { formatRenavam, generateRenavam } from "./renavam";

export const AVISO_DADOS_FICTICIOS = AVISO_PLACA;

const CURRENT_YEAR = new Date().getFullYear();

const MARCAS_MODELOS = [
  { marca: "Volkswagen", modelos: ["Gol", "Voyage", "Polo", "T-Cross", "Saveiro"] },
  { marca: "Fiat", modelos: ["Uno", "Argo", "Strada", "Toro", "Mobi"] },
  { marca: "Chevrolet", modelos: ["Onix", "Tracker", "S10", "Montana", "Spin"] },
  { marca: "Ford", modelos: ["Ka", "Ranger", "EcoSport", "Maverick"] },
  { marca: "Hyundai", modelos: ["HB20", "Creta", "Tucson", "HR"] },
  { marca: "Toyota", modelos: ["Corolla", "Hilux", "Yaris", "SW4"] },
  { marca: "Honda", modelos: ["Civic", "Fit", "HR-V", "City"] },
  { marca: "Renault", modelos: ["Sandero", "Logan", "Duster", "Kwid"] },
  { marca: "Jeep", modelos: ["Renegade", "Compass", "Commander"] },
  { marca: "Nissan", modelos: ["Kicks", "Versa", "Frontier"] },
] as const;

const CORES = [
  "Branco",
  "Preto",
  "Prata",
  "Cinza",
  "Vermelho",
  "Azul",
  "Verde",
  "Bege",
  "Marrom",
  "Amarelo",
] as const;

const COMBUSTIVEIS = ["Flex", "Gasolina", "Etanol", "Diesel", "Elétrico"] as const;

export type Veiculo = {
  marca: string;
  modelo: string;
  ano: number;
  cor: string;
  combustivel: string;
  uf: Uf;
  placa: string;
  formatoPlaca: PlacaFormat;
  renavam: string;
  renavamFormatado: string;
};

export type GenerateVeiculoOptions = {
  format?: PlacaFormat;
  uf?: Uf;
  masked?: boolean;
  nativa?: boolean;
  anoMin?: number;
  anoMax?: number;
  rng?: Rng;
};

/**
 * Ficha sintética de veículo para QA: placa, RENAVAM, marca/modelo, ano, cor.
 * Tudo gerado no cliente; nenhum DETRAN/SENATRAN.
 */
export function generateVeiculo(options: GenerateVeiculoOptions = {}): Veiculo {
  const rng = options.rng ?? Math.random;
  const format = options.format ?? "mercosul";
  const placaOptions: GeneratePlacaOptions = {
    format,
    rng,
    ...(options.uf !== undefined ? { uf: options.uf } : {}),
    ...(options.masked !== undefined ? { masked: options.masked } : {}),
    ...(options.nativa !== undefined ? { nativa: options.nativa } : {}),
  };
  const placa = generatePlaca(placaOptions);
  const uf = options.uf ?? ufFromPlaca(placa);
  if (!uf) {
    throw new Error("não foi possível determinar a UF da placa gerada");
  }

  const brand = pick(MARCAS_MODELOS, rng);
  const modelo = pick(brand.modelos, rng);
  const anoMin = options.anoMin ?? 1990;
  const anoMax = options.anoMax ?? CURRENT_YEAR;
  if (anoMax < anoMin) {
    throw new Error("anoMax deve ser maior ou igual a anoMin");
  }
  const ano = anoMin + randomInt(anoMax - anoMin + 1, rng);
  const renavam = generateRenavam({ rng });

  return {
    marca: brand.marca,
    modelo,
    ano,
    cor: pick(CORES, rng),
    combustivel: pick(COMBUSTIVEIS, rng),
    uf,
    placa,
    formatoPlaca: format,
    renavam,
    renavamFormatado: formatRenavam(renavam),
  };
}

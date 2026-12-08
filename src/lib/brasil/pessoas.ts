import { generateCpf, formatCpf } from "./cpf";
import { randomChoice, randomInt } from "./digits";

const FIRST = [
  "Ana",
  "Bruno",
  "Carla",
  "Diego",
  "Elena",
  "Felipe",
  "Gabriela",
  "Henrique",
  "Isabela",
  "João",
  "Larissa",
  "Marcos",
  "Natália",
  "Otávio",
  "Patrícia",
  "Rafael",
  "Sandra",
  "Thiago",
  "Vanessa",
  "William",
];

const LAST = [
  "Silva",
  "Santos",
  "Oliveira",
  "Souza",
  "Lima",
  "Costa",
  "Ferreira",
  "Rodrigues",
  "Almeida",
  "Pereira",
  "Carvalho",
  "Gomes",
  "Martins",
  "Ribeiro",
  "Araújo",
];

export type GeneratedPerson = {
  nome: string;
  cpf: string;
  cpfMascarado: string;
  idade: number;
  sexo: "F" | "M";
  email: string;
};

export function generatePerson(): GeneratedPerson {
  const nome = `${randomChoice(FIRST)} ${randomChoice(LAST)} ${randomChoice(LAST)}`;
  const cpf = generateCpf({ masked: false });
  const sexo = randomInt(2) === 0 ? "F" : "M";
  const idade = 18 + randomInt(50);
  const slug = nome
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z]+/g, ".")
    .replace(/^\.+|\.+$/g, "");
  return {
    nome,
    cpf,
    cpfMascarado: formatCpf(cpf),
    idade,
    sexo,
    email: `${slug}@example.test`,
  };
}
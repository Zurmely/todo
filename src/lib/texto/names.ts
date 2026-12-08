const FIRST = [
  "Ana",
  "Bruno",
  "Carla",
  "Daniel",
  "Eduarda",
  "Felipe",
  "Gabriela",
  "Henrique",
  "Isabela",
  "João",
  "Larissa",
  "Marcos",
  "Natália",
  "Pedro",
  "Rafaela",
  "Thiago",
  "Vitória",
  "Yasmin",
];

const LAST = [
  "Silva",
  "Santos",
  "Oliveira",
  "Souza",
  "Rodrigues",
  "Ferreira",
  "Alves",
  "Pereira",
  "Lima",
  "Gomes",
  "Costa",
  "Ribeiro",
  "Martins",
  "Carvalho",
  "Rocha",
  "Almeida",
  "Nascimento",
  "Araújo",
];

function pick<T>(arr: T[], rand: Uint32Array, i: number): T {
  return arr[rand[i]! % arr.length]!;
}

export function randomBrazilianNames(count: number): string[] {
  const n = Math.max(1, Math.min(count, 50));
  const buf = new Uint32Array(n * 2);
  crypto.getRandomValues(buf);
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const first = pick(FIRST, buf, i * 2);
    const last = pick(LAST, buf, i * 2 + 1);
    out.push(`${first} ${last}`);
  }
  return out;
}
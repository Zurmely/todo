/** Função que devolve um número em [0, 1). */
export type Rng = () => number;

export function randomInt(exclusiveMax: number, rng: Rng = Math.random): number {
  if (!Number.isInteger(exclusiveMax) || exclusiveMax <= 0) {
    throw new Error("exclusiveMax deve ser um inteiro positivo");
  }
  return Math.floor(rng() * exclusiveMax);
}

export function pick<T>(items: readonly T[], rng: Rng = Math.random): T {
  if (items.length === 0) {
    throw new Error("não é possível sortear de uma lista vazia");
  }
  return items[randomInt(items.length, rng)]!;
}

export function randomDigits(count: number, rng: Rng = Math.random): string {
  let out = "";
  for (let i = 0; i < count; i += 1) {
    out += String(randomInt(10, rng));
  }
  return out;
}

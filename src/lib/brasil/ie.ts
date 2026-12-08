import { isRepeatedChar, onlyDigits, randomChoice, randomDigits, randomInt, weightedSum } from "./digits";

/**
 * Inscrição Estadual by UF (SINTEGRA check-digit rules).
 * Structural validation only — never calls SEFAZ/Sintegra.
 */

export const UFS = [
  "AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT",
  "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO",
] as const;

export type Uf = (typeof UFS)[number];

export const UF_NAMES: Record<Uf, string> = {
  AC: "Acre",
  AL: "Alagoas",
  AM: "Amazonas",
  AP: "Amapá",
  BA: "Bahia",
  CE: "Ceará",
  DF: "Distrito Federal",
  ES: "Espírito Santo",
  GO: "Goiás",
  MA: "Maranhão",
  MG: "Minas Gerais",
  MS: "Mato Grosso do Sul",
  MT: "Mato Grosso",
  PA: "Pará",
  PB: "Paraíba",
  PE: "Pernambuco",
  PI: "Piauí",
  PR: "Paraná",
  RJ: "Rio de Janeiro",
  RN: "Rio Grande do Norte",
  RO: "Rondônia",
  RR: "Roraima",
  RS: "Rio Grande do Sul",
  SC: "Santa Catarina",
  SE: "Sergipe",
  SP: "São Paulo",
  TO: "Tocantins",
};

export type GenerateIeOptions = {
  masked?: boolean;
};

function padTo(n: string, length: number): string {
  return n.padStart(length, "0");
}

function dvMod11(sum: number, remainderZero: readonly number[] = [0, 1]): number {
  const remainder = sum % 11;
  if (remainderZero.includes(remainder)) return 0;
  const dv = 11 - remainder;
  return dv >= 10 ? 0 : dv;
}

function rejectJunk(digits: string): boolean {
  return !digits || isRepeatedChar(digits) && digits[0] === "0";
}

function applyMask(digits: string, pattern: string): string {
  let i = 0;
  let out = "";
  for (const ch of pattern) {
    if (ch === "#") {
      if (i >= digits.length) break;
      out += digits[i++];
    } else {
      out += ch;
    }
  }
  return i < digits.length ? out + digits.slice(i) : out;
}

function defaultNine(prefix: string | null, extraCheck?: (n: string) => boolean) {
  const weights = [9, 8, 7, 6, 5, 4, 3, 2];
  return {
    lengths: [9] as const,
    mask: "########-#",
    validate(n: string): boolean {
      const d = padTo(onlyDigits(n), 9);
      if (d.length !== 9 || rejectJunk(d)) return false;
      if (prefix && d.slice(0, prefix.length) !== prefix) return false;
      if (extraCheck && !extraCheck(d)) return false;
      return Number(d[8]) === dvMod11(weightedSum(d.slice(0, 8), weights));
    },
    generate(): string {
      const body = (prefix ?? "") + randomDigits(8 - (prefix?.length ?? 0));
      return body + String(dvMod11(weightedSum(body, weights)));
    },
  };
}

function acreLike(prefix: string | null, length = 13) {
  const p1 = [4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const p2 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  return {
    lengths: [length] as const,
    mask: "##.###.###/###-##",
    validate(n: string): boolean {
      const d = padTo(onlyDigits(n), length);
      if (d.length !== length || rejectJunk(d)) return false;
      if (prefix && d.slice(0, prefix.length) !== prefix) return false;
      const d1 = dvMod11(weightedSum(d.slice(0, 11), p1));
      const d2 = dvMod11(weightedSum(d.slice(0, 11) + String(d1), p2));
      return d.slice(11) === `${d1}${d2}`;
    },
    generate(): string {
      const body = (prefix ?? "") + randomDigits(11 - (prefix?.length ?? 0));
      const d1 = dvMod11(weightedSum(body, p1));
      const d2 = dvMod11(weightedSum(body + String(d1), p2));
      return body + String(d1) + String(d2);
    },
  };
}

const RULES: Record<Uf, { lengths: readonly number[]; mask: string; validate: (n: string) => boolean; generate: () => string }> = {
  AC: acreLike("01"),
  DF: { ...acreLike(null), mask: "###########-##" },
  AL: {
    lengths: [9],
    mask: "#########",
    validate(n) {
      const d = padTo(onlyDigits(n), 9);
      if (d.length !== 9 || d.slice(0, 2) !== "24" || rejectJunk(d)) return false;
      const soma = weightedSum(d.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]);
      const resto = (soma * 10) % 11;
      const dv = resto === 10 ? 0 : resto;
      return Number(d[8]) === dv;
    },
    generate() {
      const body = "24" + randomDigits(6);
      const soma = weightedSum(body, [9, 8, 7, 6, 5, 4, 3, 2]);
      const resto = (soma * 10) % 11;
      return body + String(resto === 10 ? 0 : resto);
    },
  },
  AM: {
    lengths: [9],
    mask: "##.###.###-#",
    validate(n) {
      const d = padTo(onlyDigits(n), 9);
      if (d.length !== 9 || rejectJunk(d)) return false;
      const soma = weightedSum(d.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]);
      let dv: number;
      if (soma < 11) dv = 11 - soma;
      else {
        const resto = soma % 11;
        dv = resto <= 1 ? 0 : 11 - resto;
      }
      return Number(d[8]) === dv;
    },
    generate() {
      const body = randomDigits(8);
      const soma = weightedSum(body, [9, 8, 7, 6, 5, 4, 3, 2]);
      let dv: number;
      if (soma < 11) dv = 11 - soma;
      else {
        const resto = soma % 11;
        dv = resto <= 1 ? 0 : 11 - resto;
      }
      return body + String(dv);
    },
  },
  AP: {
    lengths: [9],
    mask: "##.###.###-#",
    validate(n) {
      const d = padTo(onlyDigits(n), 9);
      if (d.length !== 9 || d.slice(0, 2) !== "03" || rejectJunk(d)) return false;
      const base = Number(d.slice(0, 8));
      let p = 0;
      let dd = 0;
      if (base <= 3_017_000) {
        p = 5;
        dd = 0;
      } else if (base <= 3_019_022) {
        p = 9;
        dd = 1;
      }
      const soma = p + weightedSum(d.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]);
      let dv = 11 - (soma % 11);
      if (dv === 10) dv = 0;
      else if (dv === 11) dv = dd;
      return Number(d[8]) === dv;
    },
    generate() {
      const body = "03" + padTo(String(randomInt(17_000)), 6);
      const p = 5;
      const soma = p + weightedSum(body, [9, 8, 7, 6, 5, 4, 3, 2]);
      let dv = 11 - (soma % 11);
      if (dv === 10) dv = 0;
      else if (dv === 11) dv = 0;
      return body + String(dv);
    },
  },
  BA: {
    lengths: [8, 9],
    mask: "#######-##",
    validate(n) {
      const raw = onlyDigits(n);
      const sizes = raw.length <= 8 ? [8] : [9];
      return sizes.some((len) => {
        const d = padTo(raw, len);
        if (d.length !== len || rejectJunk(d)) return false;
        const base = len === 8 ? d.slice(0, 6) : d.slice(0, 7);
        const informed = len === 8 ? d.slice(6) : d.slice(7);
        const seletor = len === 8 ? d[0]! : d[1]!;
        const mod = "0123458".includes(seletor) ? 10 : 11;
        const calc = (s: string) => {
          let sum = 0;
          for (let i = 0; i < s.length; i++) sum += Number(s[s.length - 1 - i]) * (i + 2);
          const resto = sum % mod;
          if (mod === 10) return (10 - resto) % 10;
          return resto < 2 ? 0 : 11 - resto;
        };
        const d2 = calc(base);
        const d1 = calc(base + String(d2));
        return informed === `${d1}${d2}`;
      });
    },
    generate() {
      const base = randomDigits(7);
      const seletor = base[1]!;
      const mod = "0123458".includes(seletor) ? 10 : 11;
      const calc = (s: string) => {
        let sum = 0;
        for (let i = 0; i < s.length; i++) sum += Number(s[s.length - 1 - i]) * (i + 2);
        const resto = sum % mod;
        if (mod === 10) return (10 - resto) % 10;
        return resto < 2 ? 0 : 11 - resto;
      };
      const d2 = calc(base);
      const d1 = calc(base + String(d2));
      return base + String(d1) + String(d2);
    },
  },
  CE: defaultNine(null),
  ES: {
    lengths: [9],
    mask: "###.###.##-#",
    validate(n) {
      const d = padTo(onlyDigits(n), 9);
      if (d.length !== 9 || rejectJunk(d)) return false;
      const resto = weightedSum(d.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]) % 11;
      const dv = resto < 2 ? 0 : 11 - resto;
      return Number(d[8]) === dv;
    },
    generate() {
      const body = randomDigits(8);
      const resto = weightedSum(body, [9, 8, 7, 6, 5, 4, 3, 2]) % 11;
      return body + String(resto < 2 ? 0 : 11 - resto);
    },
  },
  GO: {
    lengths: [9],
    mask: "##.###.###-#",
    validate(n) {
      const d = padTo(onlyDigits(n), 9);
      if (d.length !== 9 || rejectJunk(d)) return false;
      const pref = Number(d.slice(0, 2));
      if (!(pref === 10 || pref === 11 || pref === 15 || (pref >= 20 && pref <= 29))) return false;
      const resto = weightedSum(d.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]) % 11;
      let dv: number;
      if (resto === 0) dv = 0;
      else if (resto === 1) dv = Number(d.slice(0, 8)) >= 10_103_105 && Number(d.slice(0, 8)) <= 10_119_997 ? 1 : 0;
      else dv = 11 - resto;
      return Number(d[8]) === dv;
    },
    generate() {
      const pref = randomChoice(["10", "11", "20"]);
      const body = pref + randomDigits(6);
      const resto = weightedSum(body, [9, 8, 7, 6, 5, 4, 3, 2]) % 11;
      let dv: number;
      if (resto === 0) dv = 0;
      else if (resto === 1) {
        const n = Number(body);
        dv = n >= 10_103_105 && n <= 10_119_997 ? 1 : 0;
      } else dv = 11 - resto;
      return body + String(dv);
    },
  },
  MA: defaultNine("12"),
  MT: {
    lengths: [11],
    mask: "##########-#",
    validate(n) {
      const d = padTo(onlyDigits(n), 11);
      if (d.length !== 11 || rejectJunk(d)) return false;
      return Number(d[10]) === dvMod11(weightedSum(d.slice(0, 10), [3, 2, 9, 8, 7, 6, 5, 4, 3, 2]));
    },
    generate() {
      const body = randomDigits(10);
      return body + String(dvMod11(weightedSum(body, [3, 2, 9, 8, 7, 6, 5, 4, 3, 2])));
    },
  },
  MS: {
    lengths: [9],
    mask: "##.###.###-#",
    validate(n) {
      const d = padTo(onlyDigits(n), 9);
      if (d.length !== 9 || !["28", "50"].includes(d.slice(0, 2)) || rejectJunk(d)) return false;
      const resto = weightedSum(d.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]) % 11;
      let dv = 0;
      if (resto !== 0) {
        const t = 11 - resto;
        dv = t > 9 ? 0 : t;
      }
      return Number(d[8]) === dv;
    },
    generate() {
      const body = "28" + randomDigits(6);
      const resto = weightedSum(body, [9, 8, 7, 6, 5, 4, 3, 2]) % 11;
      let dv = 0;
      if (resto !== 0) {
        const t = 11 - resto;
        dv = t > 9 ? 0 : t;
      }
      return body + String(dv);
    },
  },
  MG: {
    lengths: [13],
    mask: "###.###.###/####",
    validate(n) {
      const d = padTo(onlyDigits(n), 13);
      if (d.length !== 13 || rejectJunk(d)) return false;
      const municipio = d.slice(0, 3);
      const inscricao = d.slice(3, 9);
      const ordem = d.slice(9, 11);
      const expanded = municipio + "0" + inscricao + ordem;
      let soma1 = 0;
      for (let i = 0; i < expanded.length; i++) {
        const prod = Number(expanded[i]) * (i % 2 === 0 ? 1 : 2);
        soma1 += Math.floor(prod / 10) + (prod % 10);
      }
      const d1 = (10 - (soma1 % 10)) % 10;
      const base2 = municipio + inscricao + ordem + String(d1);
      let soma2 = 0;
      let weight = 2;
      for (let i = base2.length - 1; i >= 0; i--) {
        soma2 += Number(base2[i]) * weight;
        weight = weight === 11 ? 2 : weight + 1;
      }
      const d2 = dvMod11(soma2);
      return d.slice(11) === `${d1}${d2}`;
    },
    generate() {
      const municipio = padTo(String(randomInt(900) + 1), 3);
      const inscricao = randomDigits(6);
      const ordem = padTo(String(randomInt(20)), 2);
      const expanded = municipio + "0" + inscricao + ordem;
      let soma1 = 0;
      for (let i = 0; i < expanded.length; i++) {
        const prod = Number(expanded[i]) * (i % 2 === 0 ? 1 : 2);
        soma1 += Math.floor(prod / 10) + (prod % 10);
      }
      const d1 = (10 - (soma1 % 10)) % 10;
      const base2 = municipio + inscricao + ordem + String(d1);
      let soma2 = 0;
      let weight = 2;
      for (let i = base2.length - 1; i >= 0; i--) {
        soma2 += Number(base2[i]) * weight;
        weight = weight === 11 ? 2 : weight + 1;
      }
      const d2 = dvMod11(soma2);
      return municipio + inscricao + ordem + String(d1) + String(d2);
    },
  },
  PA: {
    ...defaultNine("15"),
    mask: "##-######-#",
    validate(n) {
      const d = padTo(onlyDigits(n), 9);
      if (d.length !== 9 || rejectJunk(d)) return false;
      const pref = d.slice(0, 2);
      if (!["15", "75", "76", "77", "78", "79"].includes(pref)) return false;
      return Number(d[8]) === dvMod11(weightedSum(d.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]));
    },
  },
  PB: defaultNine(null),
  PR: {
    lengths: [10],
    mask: "########-##",
    validate(n) {
      const d = padTo(onlyDigits(n), 10);
      if (d.length !== 10 || rejectJunk(d)) return false;
      const d1 = dvMod11(weightedSum(d.slice(0, 8), [3, 2, 7, 6, 5, 4, 3, 2]));
      const d2 = dvMod11(weightedSum(d.slice(0, 8) + String(d1), [4, 3, 2, 7, 6, 5, 4, 3, 2]));
      return d.slice(8) === `${d1}${d2}`;
    },
    generate() {
      const body = randomDigits(8);
      const d1 = dvMod11(weightedSum(body, [3, 2, 7, 6, 5, 4, 3, 2]));
      const d2 = dvMod11(weightedSum(body + String(d1), [4, 3, 2, 7, 6, 5, 4, 3, 2]));
      return body + String(d1) + String(d2);
    },
  },
  PE: {
    lengths: [9, 14],
    mask: "#######-##",
    validate(n) {
      const raw = onlyDigits(n);
      if (rejectJunk(raw)) return false;
      if (raw.length <= 9) {
        const d = padTo(raw, 9);
        if (d.length !== 9) return false;
        const base = d.slice(0, 7);
        const d1 = dvMod11(weightedSum(base, [8, 7, 6, 5, 4, 3, 2]));
        const d2 = dvMod11(weightedSum(base, [9, 8, 7, 6, 5, 4, 3, 2]) + d1 * 2);
        return d.slice(7) === `${d1}${d2}`;
      }
      const d = padTo(raw, 14);
      if (d.length !== 14) return false;
      let dig = 11 - (weightedSum(d.slice(0, 13), [5, 4, 3, 2, 1, 9, 8, 7, 6, 5, 4, 3, 2]) % 11);
      if (dig > 9) dig -= 10;
      return Number(d[13]) === dig;
    },
    generate() {
      const base = randomDigits(7);
      const d1 = dvMod11(weightedSum(base, [8, 7, 6, 5, 4, 3, 2]));
      const d2 = dvMod11(weightedSum(base, [9, 8, 7, 6, 5, 4, 3, 2]) + d1 * 2);
      return base + String(d1) + String(d2);
    },
  },
  PI: defaultNine(null),
  RJ: {
    lengths: [8],
    mask: "##.###.##-#",
    validate(n) {
      const d = padTo(onlyDigits(n), 8);
      if (d.length !== 8 || rejectJunk(d)) return false;
      const resto = weightedSum(d.slice(0, 7), [2, 7, 6, 5, 4, 3, 2]) % 11;
      const dv = resto <= 1 ? 0 : 11 - resto;
      return Number(d[7]) === dv;
    },
    generate() {
      const body = randomDigits(7);
      const resto = weightedSum(body, [2, 7, 6, 5, 4, 3, 2]) % 11;
      return body + String(resto <= 1 ? 0 : 11 - resto);
    },
  },
  RN: {
    lengths: [9, 10],
    mask: "##.###.###-#",
    validate(n) {
      const raw = onlyDigits(n);
      if (rejectJunk(raw)) return false;
      const len = raw.length <= 9 ? 9 : 10;
      const d = padTo(raw, len);
      if (d.slice(0, 2) !== "20" || (d.length !== 9 && d.length !== 10)) return false;
      const weights = d.length === 9 ? [9, 8, 7, 6, 5, 4, 3, 2] : [10, 9, 8, 7, 6, 5, 4, 3, 2];
      const resto = (weightedSum(d.slice(0, -1), weights) * 10) % 11;
      const dv = resto === 10 ? 0 : resto;
      return Number(d.at(-1)) === dv;
    },
    generate() {
      const body = "20" + randomDigits(6);
      const resto = (weightedSum(body, [9, 8, 7, 6, 5, 4, 3, 2]) * 10) % 11;
      return body + String(resto === 10 ? 0 : resto);
    },
  },
  RS: {
    lengths: [10],
    mask: "###/#######",
    validate(n) {
      const d = padTo(onlyDigits(n), 10);
      if (d.length !== 10 || rejectJunk(d)) return false;
      return Number(d[9]) === dvMod11(weightedSum(d.slice(0, 9), [2, 9, 8, 7, 6, 5, 4, 3, 2]));
    },
    generate() {
      const body = randomDigits(9);
      return body + String(dvMod11(weightedSum(body, [2, 9, 8, 7, 6, 5, 4, 3, 2])));
    },
  },
  RO: {
    lengths: [9, 14],
    mask: "#############-#",
    validate(n) {
      const raw = onlyDigits(n);
      if (rejectJunk(raw)) return false;
      if (raw.length <= 9) {
        const d = padTo(raw, 9);
        if (d.length !== 9) return false;
        let dv = 11 - (weightedSum(d.slice(3, 8), [6, 5, 4, 3, 2]) % 11);
        if (dv > 9) dv -= 10;
        return Number(d[8]) === dv;
      }
      const d = padTo(raw, 14);
      if (d.length !== 14) return false;
      let dv = 11 - (weightedSum(d.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]) % 11);
      if (dv > 9) dv -= 10;
      return Number(d[13]) === dv;
    },
    generate() {
      const body = randomDigits(13);
      let dv = 11 - (weightedSum(body, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]) % 11);
      if (dv > 9) dv -= 10;
      return body + String(dv);
    },
  },
  RR: {
    lengths: [9],
    mask: "########-#",
    validate(n) {
      const d = padTo(onlyDigits(n), 9);
      if (d.length !== 9 || d.slice(0, 2) !== "24" || rejectJunk(d)) return false;
      const dv = weightedSum(d.slice(0, 8), [1, 2, 3, 4, 5, 6, 7, 8]) % 9;
      return Number(d[8]) === dv;
    },
    generate() {
      const body = "24" + randomDigits(6);
      return body + String(weightedSum(body, [1, 2, 3, 4, 5, 6, 7, 8]) % 9);
    },
  },
  SC: defaultNine(null),
  SE: defaultNine(null),
  SP: {
    lengths: [12, 13],
    mask: "###.###.###.###",
    validate(n) {
      const cleaned = String(n).toUpperCase().replace(/[^0-9P]/g, "");
      if (cleaned.startsWith("P")) {
        const d = onlyDigits(cleaned.slice(1));
        if (d.length !== 12 || rejectJunk(d)) return false;
        const dv = (weightedSum(d.slice(0, 8), [1, 3, 4, 5, 6, 7, 8, 10]) % 11) % 10;
        return Number(d[8]) === dv;
      }
      const d = padTo(onlyDigits(cleaned), 12);
      if (d.length !== 12 || rejectJunk(d)) return false;
      const d1 = (weightedSum(d.slice(0, 8), [1, 3, 4, 5, 6, 7, 8, 10]) % 11) % 10;
      if (Number(d[8]) !== d1) return false;
      const d2 = (weightedSum(d.slice(0, 11), [3, 2, 10, 9, 8, 7, 6, 5, 4, 3, 2]) % 11) % 10;
      return Number(d[11]) === d2;
    },
    generate() {
      const body = randomDigits(8);
      const d1 = (weightedSum(body, [1, 3, 4, 5, 6, 7, 8, 10]) % 11) % 10;
      const mid = randomDigits(2);
      const eleven = body + String(d1) + mid;
      const d2 = (weightedSum(eleven, [3, 2, 10, 9, 8, 7, 6, 5, 4, 3, 2]) % 11) % 10;
      return eleven + String(d2);
    },
  },
  TO: {
    lengths: [9, 11],
    mask: "##########-#",
    validate(n) {
      const raw = onlyDigits(n);
      if (rejectJunk(raw)) return false;
      if (raw.length <= 9) {
        const d = padTo(raw, 9);
        if (d.length !== 9) return false;
        const resto = weightedSum(d.slice(0, 8), [9, 8, 7, 6, 5, 4, 3, 2]) % 11;
        const dv = resto < 2 ? 0 : 11 - resto;
        return Number(d[8]) === dv;
      }
      const d = padTo(raw, 11);
      if (d.length !== 11 || !["01", "02", "03", "99"].includes(d.slice(2, 4))) return false;
      const base = d.slice(0, 2) + d.slice(4, 10);
      const resto = weightedSum(base, [9, 8, 7, 6, 5, 4, 3, 2]) % 11;
      const dv = resto < 2 ? 0 : 11 - resto;
      return Number(d[10]) === dv;
    },
    generate() {
      const tipo = randomChoice(["01", "02", "03", "99"]);
      const raiz = randomDigits(2);
      const corpo = randomDigits(6);
      const base = raiz + corpo;
      const resto = weightedSum(base, [9, 8, 7, 6, 5, 4, 3, 2]) % 11;
      const dv = resto < 2 ? 0 : 11 - resto;
      return raiz + tipo + corpo + String(dv);
    },
  },
};

RULES.SC = { ...defaultNine(null), mask: "###.###.###" };
RULES.CE = { ...defaultNine(null), mask: "########-#" };
RULES.SE = { ...defaultNine(null), mask: "########-#" };
RULES.PI = { ...defaultNine(null), mask: "#########" };
RULES.PB = { ...defaultNine(null), mask: "########-#" };

function parseUf(uf: string): Uf {
  const key = uf.trim().toUpperCase() as Uf;
  if (!UFS.includes(key)) throw new Error(`UF desconhecida: ${uf}`);
  return key;
}

export function isUf(value: string): value is Uf {
  return UFS.includes(value.trim().toUpperCase() as Uf);
}

export function stripIe(input: string): string {
  const upper = input.toUpperCase();
  if (upper.replace(/\s/g, "") === "ISENTO") return "ISENTO";
  if (upper.includes("P")) return upper.replace(/[^0-9P]/g, "");
  return onlyDigits(input);
}

export function formatIe(uf: string, input: string): string {
  const key = parseUf(uf);
  const stripped = stripIe(input);
  if (stripped === "ISENTO") return "ISENTO";
  if (stripped.startsWith("P")) return stripped;
  return applyMask(onlyDigits(stripped), RULES[key].mask);
}

export function isValidIe(uf: string, input: string): boolean {
  if (!input?.trim()) return false;
  if (stripIe(input) === "ISENTO") return true;
  try {
    return RULES[parseUf(uf)].validate(input);
  } catch {
    return false;
  }
}

export function generateIe(uf: string, options: GenerateIeOptions = {}): string {
  const key = parseUf(uf);
  let raw = RULES[key].generate();
  for (let i = 0; i < 20 && !RULES[key].validate(raw); i++) {
    raw = RULES[key].generate();
  }
  if (!RULES[key].validate(raw)) {
    throw new Error(`Falha ao gerar IE para ${key}`);
  }
  return options.masked ? formatIe(key, raw) : onlyDigits(raw);
}

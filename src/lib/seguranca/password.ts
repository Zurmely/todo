export type PasswordOptions = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
};

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?";

export function buildCharset(options: PasswordOptions): string {
  let charset = "";
  if (options.uppercase) charset += UPPER;
  if (options.lowercase) charset += LOWER;
  if (options.numbers) charset += DIGITS;
  if (options.symbols) charset += SYMBOLS;
  return charset;
}

export function generatePassword(options: PasswordOptions): string {
  const charset = buildCharset(options);
  if (!charset.length || options.length < 1) {
    throw new Error("Opções inválidas: escolha ao menos um tipo de caractere.");
  }
  const bytes = new Uint32Array(options.length);
  crypto.getRandomValues(bytes);
  let out = "";
  for (let i = 0; i < options.length; i++) {
    out += charset[bytes[i]! % charset.length];
  }
  return out;
}

/** Bits of entropy (log2(charset^length)). */
export function estimateEntropyBits(options: PasswordOptions): number {
  const charset = buildCharset(options);
  if (!charset.length || options.length < 1) return 0;
  return options.length * Math.log2(charset.length);
}

export function entropyLabel(bits: number): "fraca" | "razoável" | "forte" | "muito forte" {
  if (bits < 40) return "fraca";
  if (bits < 60) return "razoável";
  if (bits < 80) return "forte";
  return "muito forte";
}
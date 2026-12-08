const PASSPHRASE_WORDS = [
  "abacate", "agenda", "alguma", "altura", "amarelo", "amigo", "ancora", "animal",
  "aprender", "arco", "areia", "aventura", "bairro", "banana", "barco", "barulho",
  "bicicleta", "biscoito", "branco", "brisa", "cadeira", "caminho", "campo", "caneta",
  "capa", "carro", "carta", "castelo", "cidade", "cinza", "claridade", "clima",
  "cobertor", "coelho", "colina", "computador", "coragem", "coracao", "coruja", "cristal",
  "danca", "deserto", "diamante", "doce", "escola", "espelho", "estacao", "estrela",
  "familia", "farol", "festival", "foguete", "fonte", "forca", "foto", "futuro",
  "gato", "gelo", "genio", "grama", "grampeador", "guarda", "harmonia", "horizonte",
  "ilha", "imagem", "janela", "jardim", "jornada", "lago", "lareira", "laranja",
  "lente", "letra", "livro", "lua", "madeira", "mago", "mapa", "mar",
  "melodia", "mensagem", "mesa", "meteoro", "montanha", "museu", "musica", "navio",
  "neve", "nuvem", "oasis", "oceano", "olhar", "onda", "orquestra", "papel",
  "parque", "passaro", "pedra", "piano", "pintura", "planta", "praia", "presente",
  "quarto", "queda", "rainha", "relampago", "relogio", "rio", "rocha", "rosa",
  "sabedoria", "sabonete", "sagrado", "semente", "silencio", "sol", "sonho", "sorriso",
  "tampa", "teclado", "tempo", "terra", "tesouro", "tigre", "tocha", "trovao",
  "uniforme", "vale", "vela", "vento", "verde", "viagem", "vila", "violino",
  "vitoria", "volta", "zebra", "zelo", "zona", "zoom",
] as const;

export type PasswordOptions = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeSimilar?: boolean;
};

export type PassphraseOptions = {
  wordCount: number;
  separator: string;
  capitalize: boolean;
};

export type SecretKeyOptions = {
  bits: number;
  format: "hex" | "base64";
};

const LOWER = "abcdefghijkmnopqrstuvwxyz";
const LOWER_ALL = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const UPPER_ALL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "23456789";
const DIGITS_ALL = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?";
const SYMBOLS_MAIN = "!@#$%^&*()-_=+[]{};:,.<>?";
const SIMILAR = new Set(["i", "l", "1", "o", "0", "I", "O"]);

function randomIndex(max: number): number {
  if (max <= 0) throw new Error("max");
  const array = new Uint32Array(1);
  const limit = Math.floor(0x1_0000_0000 / max) * max;
  let value = 0;
  do {
    crypto.getRandomValues(array);
    value = array[0];
  } while (value >= limit);
  return value % max;
}

function pickUnbiased(chars: string): string {
  return chars[randomIndex(chars.length)];
}

export function buildCharset(options: PasswordOptions): string {
  const similar = options.excludeSimilar === true;
  let charset = "";
  if (options.uppercase) charset += similar ? UPPER : UPPER_ALL;
  if (options.lowercase) charset += similar ? LOWER : LOWER_ALL;
  if (options.numbers) charset += similar ? DIGITS : DIGITS_ALL;
  if (options.symbols) charset += similar ? SYMBOLS : SYMBOLS_MAIN;
  if (similar) {
    charset = [...charset].filter((c) => !SIMILAR.has(c)).join("");
  }
  return charset;
}

export function generatePassword(options: PasswordOptions): string {
  const charset = buildCharset(options);
  if (!charset.length || options.length < 1) {
    throw new Error("Opções inválidas: escolha ao menos um tipo de caractere.");
  }
  const length = Math.min(128, Math.max(1, Math.round(options.length)));
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += pickUnbiased(charset);
  }
  return out;
}

/** Bits of entropy (log2(charset^length)). */
export function estimateEntropyBits(options: PasswordOptions): number {
  const charset = buildCharset(options);
  if (!charset.length || options.length < 1) return 0;
  const length = Math.min(128, Math.max(1, Math.round(options.length)));
  return length * Math.log2(charset.length);
}

export function entropyLabel(bits: number): "fraca" | "razoável" | "forte" | "muito forte" {
  if (bits < 40) return "fraca";
  if (bits < 60) return "razoável";
  if (bits < 80) return "forte";
  return "muito forte";
}

export function generatePassphrase(options: PassphraseOptions): string {
  const count = Math.min(12, Math.max(3, Math.round(options.wordCount)));
  const words: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const word = PASSPHRASE_WORDS[randomIndex(PASSPHRASE_WORDS.length)];
    words.push(options.capitalize ? word[0].toUpperCase() + word.slice(1) : word);
  }
  return words.join(options.separator || "-");
}

export function generateSecretKey(options: SecretKeyOptions): string {
  const bits = Math.min(512, Math.max(128, Math.round(options.bits)));
  const bytes = new Uint8Array(bits / 8);
  crypto.getRandomValues(bytes);
  if (options.format === "base64") {
    let binary = "";
    for (const b of bytes) binary += String.fromCharCode(b);
    return btoa(binary);
  }
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function generatePin(length: number): string {
  const size = Math.min(12, Math.max(4, Math.round(length)));
  const digits = DIGITS_ALL;
  let out = "";
  for (let i = 0; i < size; i += 1) out += pickUnbiased(digits);
  return out;
}

export function passwordEntropyBits(options: PasswordOptions): number {
  return estimateEntropyBits(options);
}

export function passphraseEntropyBits(wordCount: number): number {
  const count = Math.min(12, Math.max(3, Math.round(wordCount)));
  return Math.log2(PASSPHRASE_WORDS.length) * count;
}

export function estimateOfflineCrackTime(bits: number): string {
  if (bits <= 0) return "—";
  const guessesPerSecond = 1e10;
  const seconds = 2 ** bits / guessesPerSecond;
  if (seconds < 60) return "menos de 1 minuto";
  if (seconds < 3600) return `${Math.ceil(seconds / 60)} minutos`;
  if (seconds < 86400) return `${Math.ceil(seconds / 3600)} horas`;
  if (seconds < 86400 * 365) return `${Math.ceil(seconds / 86400)} dias`;
  if (seconds < 86400 * 365 * 1000) return `${Math.ceil(seconds / (86400 * 365))} anos`;
  return "séculos ou mais";
}
export type CaseId =
  | "lower"
  | "upper"
  | "camel"
  | "pascal"
  | "kebab"
  | "snake"
  | "constant"
  | "dot"
  | "path"
  | "title"
  | "sentence";

function wordsFrom(input: string): string[] {
  const normalized = input
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim();
  if (!normalized) return [];
  return normalized.split(/\s+/);
}

export function convertCase(input: string, id: CaseId): string {
  if (!input.trim()) return "";
  const words = wordsFrom(input);
  if (!words.length) return input;

  const lower = words.map((w) => w.toLowerCase());
  const upper = words.map((w) => w.toUpperCase());

  switch (id) {
    case "lower":
      return input.toLowerCase();
    case "upper":
      return input.toUpperCase();
    case "camel":
      return lower
        .map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
        .join("");
    case "pascal":
      return lower.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("");
    case "kebab":
      return lower.join("-");
    case "snake":
      return lower.join("_");
    case "constant":
      return upper.join("_");
    case "dot":
      return lower.join(".");
    case "path":
      return lower.join("/");
    case "title":
      return lower.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    case "sentence": {
      const s = lower.join(" ");
      return s.charAt(0).toUpperCase() + s.slice(1);
    }
    default:
      return input;
  }
}

export function toSlug(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
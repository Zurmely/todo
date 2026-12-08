export type CaseMode =
  | "upper"
  | "lower"
  | "title"
  | "sentence"
  | "camel"
  | "pascal"
  | "snake"
  | "kebab"
  | "constant";

export function convertCase(text: string, mode: CaseMode): string {
  switch (mode) {
    case "upper":
      return text.toUpperCase();
    case "lower":
      return text.toLowerCase();
    case "title":
      return text.replace(/\S+/g, (word) => word[0]?.toUpperCase() + word.slice(1).toLowerCase());
    case "sentence":
      return text.replace(/(^\s*\S|[.!?]\s+\S)/g, (c) => c.toUpperCase());
    case "camel":
      return toWords(text)
        .map((w, i) => (i === 0 ? w.toLowerCase() : capitalize(w)))
        .join("");
    case "pascal":
      return toWords(text).map(capitalize).join("");
    case "snake":
      return toWords(text).map((w) => w.toLowerCase()).join("_");
    case "kebab":
      return toWords(text).map((w) => w.toLowerCase()).join("-");
    case "constant":
      return toWords(text).map((w) => w.toUpperCase()).join("_");
    default:
      return text;
  }
}

function capitalize(word: string): string {
  if (!word) return word;
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}

function toWords(text: string): string[] {
  return text
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}
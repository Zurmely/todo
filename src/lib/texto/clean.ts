export function removeAccents(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "");
}

export function trimWhitespace(text: string, mode: "both" | "lines" | "collapse"): string {
  switch (mode) {
    case "both":
      return text.trim();
    case "lines":
      return text
        .split("\n")
        .map((line) => line.trim())
        .join("\n");
    case "collapse":
      return text.replace(/\s+/g, " ").trim();
    default:
      return text;
  }
}

export function removeEmptyLines(text: string): string {
  return text
    .split("\n")
    .filter((line) => line.trim() !== "")
    .join("\n");
}

export function invertText(text: string): string {
  return [...text].reverse().join("");
}

export function sortLines(text: string, direction: "asc" | "desc"): string {
  const lines = text.split("\n");
  lines.sort((a, b) => (direction === "asc" ? a.localeCompare(b, "pt-BR") : b.localeCompare(a, "pt-BR")));
  return lines.join("\n");
}

export function uniqueLines(text: string): string {
  const seen = new Set<string>();
  return text
    .split("\n")
    .filter((line) => {
      if (seen.has(line)) return false;
      seen.add(line);
      return true;
    })
    .join("\n");
}

export function findReplace(text: string, find: string, replace: string, replaceAll: boolean): string {
  if (!find) return text;
  if (replaceAll) return text.split(find).join(replace);
  const idx = text.indexOf(find);
  if (idx === -1) return text;
  return text.slice(0, idx) + replace + text.slice(idx + find.length);
}

export function splitString(text: string, delimiter: string): string[] {
  if (!delimiter) return [text];
  return text.split(delimiter);
}

export function truncateText(text: string, maxLength: number, ellipsis = "…"): string {
  if (maxLength < 1 || text.length <= maxLength) return text;
  return text.slice(0, maxLength - ellipsis.length) + ellipsis;
}
export type AddLineNumbersOptions = {
  /** First line number (default 1). */
  start?: number;
  /** Suffix after the number (default ". "). */
  suffix?: string;
};

/** Add sequential line numbers. Empty string returns "". */
export function addLineNumbers(text: string, options: AddLineNumbersOptions = {}): string {
  if (text === "") return "";
  const start = options.start ?? 1;
  const suffix = options.suffix ?? ". ";
  const lines = text.split("\n");
  const width = String(start + lines.length - 1).length;
  return lines
    .map((line, i) => {
      const n = String(start + i).padStart(width, " ");
      return `${n}${suffix}${line}`;
    })
    .join("\n");
}

/** Remove common leading line-number prefixes (1. 1) 1: 1 - etc.). */
export function removeLineNumbers(text: string): string {
  if (text === "") return "";
  return text
    .split("\n")
    .map((line) => line.replace(/^\s*\d+[\s.)[\]:-]+/, ""))
    .join("\n");
}
export type PercentMode = "of" | "change" | "what-percent";

export function calculatePercent(
  mode: PercentMode,
  a: number,
  b: number,
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  switch (mode) {
    case "of":
      return (a / 100) * b;
    case "change":
      if (b === 0) return null;
      return ((a - b) / b) * 100;
    case "what-percent":
      if (b === 0) return null;
      return (a / b) * 100;
    default:
      return null;
  }
}
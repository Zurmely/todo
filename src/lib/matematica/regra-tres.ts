export type RuleOfThreeKind = "direct" | "inverse";

export function ruleOfThree(
  kind: RuleOfThreeKind,
  a: number,
  b: number,
  c: number,
): number | null {
  if (![a, b, c].every((v) => Number.isFinite(v))) return null;
  if (kind === "direct") {
    if (a === 0) return null;
    return (b * c) / a;
  }
  if (b === 0 || c === 0) return null;
  return (a * b) / c;
}
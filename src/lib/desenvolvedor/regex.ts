export type RegexFlagKey = "g" | "i" | "m" | "s" | "u" | "d";

export type RegexTestResult =
  | { ok: true; matches: RegExpMatchArray[]; groups: string[][]; replaced?: string }
  | { ok: false; message: string };

export function buildFlags(flags: Partial<Record<RegexFlagKey, boolean>>): string {
  return (["g", "i", "m", "s", "u", "d"] as const)
    .filter((f) => flags[f])
    .join("");
}

/** Documented fixtures for Regex Tester (see tests). */
export const REGEX_TEST_FIXTURES = [
  { pattern: "\\d+", text: "abc 42 xyz", flags: {} as Partial<Record<RegexFlagKey, boolean>>, expectMatch: true },
  { pattern: "^foo$", text: "bar", flags: {}, expectMatch: false },
  { pattern: "(a)(b)", text: "ab", flags: {}, expectMatch: true },
] as const;

export function testRegex(
  pattern: string,
  text: string,
  flags: Partial<Record<RegexFlagKey, boolean>>,
  replaceWith?: string,
): RegexTestResult {
  if (!pattern.trim()) {
    return { ok: false, message: "Informe um padrão de expressão regular." };
  }
  let re: RegExp;
  try {
    re = new RegExp(pattern, buildFlags(flags));
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Padrão inválido.";
    return { ok: false, message: msg };
  }

  if (!text && !replaceWith) {
    return { ok: true, matches: [], groups: [] };
  }

  const matches: RegExpMatchArray[] = [];
  const groups: string[][] = [];

  if (flags.g) {
    for (const m of text.matchAll(re)) {
      matches.push(m);
      groups.push(m.slice(1).map((g) => g ?? ""));
    }
  } else {
    const m = text.match(re);
    if (m) {
      matches.push(m);
      groups.push(m.slice(1).map((g) => g ?? ""));
    }
  }

  let replaced: string | undefined;
  if (replaceWith !== undefined) {
    try {
      replaced = text.replace(re, replaceWith);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Substituição inválida.";
      return { ok: false, message: msg };
    }
  }

  return { ok: true, matches, groups, replaced };
}

export function escapeRegexLiteral(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function splitByRegex(pattern: string, text: string, flags: Partial<Record<RegexFlagKey, boolean>>):
  | { ok: true; parts: string[] }
  | { ok: false; message: string } {
  if (!pattern.trim()) {
    return { ok: false, message: "Informe um padrão." };
  }
  try {
    const re = new RegExp(pattern, buildFlags(flags));
    return { ok: true, parts: text.split(re) };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Padrão inválido." };
  }
}

export function extractMatches(pattern: string, text: string, flags: Partial<Record<RegexFlagKey, boolean>>):
  | { ok: true; lines: string[] }
  | { ok: false; message: string } {
  const result = testRegex(pattern, text, { ...flags, g: true });
  if (!result.ok) return result;
  const lines = result.matches.map((m) => m[0] ?? "");
  return { ok: true, lines };
}
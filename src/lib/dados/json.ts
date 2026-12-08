export class JsonToolError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "JsonToolError";
  }
}

export function formatJson(input: string, indent = 2): string {
  const parsed = JSON.parse(input);
  return JSON.stringify(parsed, null, indent);
}

export function minifyJson(input: string): string {
  return JSON.stringify(JSON.parse(input));
}

export function validateJson(input: string): { valid: true } | { valid: false; message: string } {
  try {
    JSON.parse(input);
    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      message: error instanceof Error ? error.message : "JSON inválido.",
    };
  }
}

export function escapeJsonString(input: string): string {
  return JSON.stringify(input);
}

export function unescapeJsonString(input: string): string {
  const trimmed = input.trim();
  try {
    const parsed = JSON.parse(trimmed.startsWith('"') ? trimmed : `"${trimmed}"`);
    return String(parsed);
  } catch {
    throw new JsonToolError("Não foi possível interpretar a string escapada.");
  }
}

export function flattenObject(
  input: unknown,
  prefix = "",
  out: Record<string, unknown> = {},
): Record<string, unknown> {
  if (input !== null && typeof input === "object" && !Array.isArray(input)) {
    for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
      const path = prefix ? `${prefix}.${key}` : key;
      flattenObject(value, path, out);
    }
    return out;
  }
  if (Array.isArray(input)) {
    input.forEach((value, index) => {
      flattenObject(value, `${prefix}[${index}]`, out);
    });
    return out;
  }
  if (prefix) out[prefix] = input;
  return out;
}

export function sortJsonKeys(input: unknown): unknown {
  if (Array.isArray(input)) return input.map(sortJsonKeys);
  if (input !== null && typeof input === "object") {
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(input as Record<string, unknown>).sort()) {
      sorted[key] = sortJsonKeys((input as Record<string, unknown>)[key]);
    }
    return sorted;
  }
  return input;
}

export function jsonDiff(a: unknown, b: unknown, path = ""): string[] {
  const lines: string[] = [];
  if (typeof a !== typeof b) {
    lines.push(`${path || "/"}: tipo ${typeof a} ≠ ${typeof b}`);
    return lines;
  }
  if (a === b) return lines;
  if (typeof a !== "object" || a === null || b === null) {
    lines.push(`${path || "/"}: ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`);
    return lines;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    const len = Math.max(a.length, b.length);
    for (let i = 0; i < len; i++) {
      lines.push(...jsonDiff(a[i], b[i], `${path}[${i}]`));
    }
    return lines;
  }
  const keys = new Set([...Object.keys(a as object), ...Object.keys(b as object)]);
  for (const key of keys) {
    const p = path ? `${path}.${key}` : key;
    lines.push(
      ...jsonDiff(
        (a as Record<string, unknown>)[key],
        (b as Record<string, unknown>)[key],
        p,
      ),
    );
  }
  return lines;
}

export function csvFromJsonArray(data: unknown[]): { headers: string[]; rows: string[][] } {
  if (!Array.isArray(data) || data.length === 0) {
    return { headers: [], rows: [] };
  }
  const headers = [
    ...new Set(
      data.flatMap((row) =>
        row && typeof row === "object" && !Array.isArray(row)
          ? Object.keys(row as Record<string, unknown>)
          : [],
      ),
    ),
  ];
  const rows = data.map((row) =>
    headers.map((h) => {
      const v = (row as Record<string, unknown>)?.[h];
      return v === undefined || v === null ? "" : String(v);
    }),
  );
  return { headers, rows };
}

export function jsonFromCsv(headers: string[], rows: string[][]): unknown[] {
  return rows.map((row) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h] = row[i] ?? "";
    });
    return obj;
  });
}
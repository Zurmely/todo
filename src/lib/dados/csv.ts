export type CsvParseOptions = {
  delimiter?: string;
  quote?: string;
};

export type CsvTable = {
  headers: string[];
  rows: string[][];
  delimiter: string;
};

export class CsvParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CsvParseError";
  }
}

export function detectDelimiter(text: string): string {
  const firstLine = text.split(/\r?\n/)[0] ?? "";
  const counts = new Map<string, number>();
  for (const d of [",", ";", "\t", "|"]) {
    counts.set(d, (firstLine.match(new RegExp(`\\${d}`, "g")) ?? []).length);
  }
  let best = ",";
  let bestCount = -1;
  for (const [d, c] of counts) {
    if (c > bestCount) {
      best = d;
      bestCount = c;
    }
  }
  return best;
}

export function parseCsv(text: string, options: CsvParseOptions = {}): CsvTable {
  const delimiter = options.delimiter ?? detectDelimiter(text);
  const quote = options.quote ?? '"';
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  const len = text.length;
  for (let i = 0; i < len; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === quote && next === quote) {
        field += quote;
        i++;
      } else if (ch === quote) {
        inQuotes = false;
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === quote) {
      inQuotes = true;
      continue;
    }
    if (ch === delimiter) {
      row.push(field);
      field = "";
      continue;
    }
    if (ch === "\n" || (ch === "\r" && next === "\n")) {
      if (ch === "\r") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      continue;
    }
    field += ch;
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  if (rows.length === 0) {
    return { headers: [], rows: [], delimiter };
  }
  const headers = rows[0] ?? [];
  const body = rows.slice(1);
  return { headers, rows: body, delimiter };
}

function escapeField(field: string, delimiter: string, quote: string): string {
  if (field.includes(delimiter) || field.includes(quote) || field.includes("\n")) {
    return `${quote}${field.replaceAll(quote, quote + quote)}${quote}`;
  }
  return field;
}

export function stringifyCsv(table: CsvTable): string {
  const { delimiter, quote = '"' } = table as CsvTable & { quote?: string };
  const lines = [table.headers, ...table.rows].map((row) =>
    row.map((f) => escapeField(f, delimiter, quote)).join(delimiter),
  );
  return lines.join("\n");
}

export type ColumnProfile = {
  name: string;
  nonEmpty: number;
  unique: number;
  sample: string[];
};

export function profileCsv(table: CsvTable): ColumnProfile[] {
  return table.headers.map((name, col) => {
    const values = table.rows.map((row) => row[col] ?? "").filter((v) => v !== "");
    const sample = [...new Set(values)].slice(0, 5);
    return {
      name,
      nonEmpty: values.length,
      unique: new Set(values).size,
      sample,
    };
  });
}

export function cleanCsvRows(table: CsvTable): CsvTable {
  const trimmed = table.rows
    .map((row) => row.map((c) => c.trim()))
    .filter((row) => row.some((c) => c !== ""));
  return { ...table, rows: trimmed };
}
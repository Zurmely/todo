import * as React from "react";
import { toast } from "sonner";

import { CopyButton } from "@/components/tools/CopyButton";
import { DropZone } from "@/components/tools/DropZone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { downloadText } from "@/lib/client/download";
import { readAsText } from "@/lib/client/file";
import { parseCsv, stringifyCsv } from "@/lib/dados/csv";
import {
  JsonToolError,
  csvFromJsonArray,
  escapeJsonString,
  flattenObject,
  formatJson,
  jsonDiff,
  jsonFromCsv,
  minifyJson,
  sortJsonKeys,
  unescapeJsonString,
  validateJson,
} from "@/lib/dados/json";

export type DataToolVariant = string;

const samples = {
  json: '{\n  "nome": "Ana",\n  "itens": [1, 2]\n}',
  csv: "nome,valor\nAna,1\nBruno,2",
};

export default function DataToolHost({ variant }: { variant: DataToolVariant }) {
  const [input, setInput] = React.useState(samples.json);
  const [inputB, setInputB] = React.useState('{"nome":"B"}');
  const [output, setOutput] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    setInput(variant.startsWith("csv") ? samples.csv : samples.json);
    setOutput("");
    setError(null);
  }, [variant]);

  const run = React.useCallback(() => {
    try {
      setError(null);
      switch (variant) {
        case "json-formatter":
          setOutput(formatJson(input));
          break;
        case "json-minifier":
          setOutput(minifyJson(input));
          break;
        case "json-validator": {
          const result = validateJson(input);
          setOutput(result.valid ? "JSON válido." : result.message);
          break;
        }
        case "json-escape":
          setOutput(escapeJsonString(input));
          break;
        case "json-unescape":
          setOutput(unescapeJsonString(input));
          break;
        case "json-flatten":
          setOutput(JSON.stringify(flattenObject(JSON.parse(input)), null, 2));
          break;
        case "json-sort-keys":
          setOutput(JSON.stringify(sortJsonKeys(JSON.parse(input)), null, 2));
          break;
        case "json-diff": {
          const lines = jsonDiff(JSON.parse(input), JSON.parse(inputB));
          setOutput(lines.length ? lines.join("\n") : "Sem diferenças.");
          break;
        }
        case "json-to-csv": {
          const data = JSON.parse(input) as unknown[];
          const table = csvFromJsonArray(Array.isArray(data) ? data : [data]);
          setOutput(stringifyCsv({ ...table, delimiter: "," }));
          break;
        }
        case "csv-to-json": {
          const table = parseCsv(input);
          setOutput(JSON.stringify(jsonFromCsv(table.headers, table.rows), null, 2));
          break;
        }
        case "csv-formatter": {
          const table = parseCsv(input);
          setOutput(stringifyCsv(table));
          break;
        }
        case "csv-to-tsv": {
          const table = parseCsv(input);
          setOutput(stringifyCsv({ ...table, delimiter: "\t" }));
          break;
        }
        case "tsv-to-csv": {
          const table = parseCsv(input, { delimiter: "\t" });
          setOutput(stringifyCsv({ ...table, delimiter: "," }));
          break;
        }
        case "mock-data-generator":
          setOutput(
            JSON.stringify(
              Array.from({ length: 5 }, (_, i) => ({
                id: i + 1,
                nome: `Pessoa ${i + 1}`,
                email: `user${i + 1}@exemplo.test`,
                ativo: i % 2 === 0,
              })),
              null,
              2,
            ),
          );
          break;
        case "json-studio":
        case "json-viewer":
          setOutput(formatJson(input));
          break;
        case "json-unflatten":
          setOutput(JSON.stringify(unflattenObject(JSON.parse(input)), null, 2));
          break;
        case "csv-analyzer":
        case "csv-missing":
        case "csv-validator": {
          const table = parseCsv(input);
          const rows = table.rows.length;
          const cols = table.headers.length;
          const empty = table.rows.flat().filter((c) => !c.trim()).length;
          setOutput(`Linhas: ${rows}\nColunas: ${cols}\nCélulas vazias: ${empty}`);
          break;
        }
        case "yaml-json":
          setOutput(yamlToJson(input));
          break;
        case "json-to-typescript":
          setOutput(jsonToTs(JSON.parse(input)));
          break;
        case "json-path":
          setOutput(JSON.stringify(simpleJsonPath(JSON.parse(input), "$"), null, 2));
          break;
        case "mock-csv": {
          const table = csvFromJsonArray(
            JSON.parse(
              '[{"nome":"Ana","cidade":"SP"},{"nome":"Bruno","cidade":"RJ"}]',
            ) as unknown[],
          );
          setOutput(stringifyCsv({ ...table, delimiter: "," }));
          break;
        }
        case "statistics-calculator":
        case "standard-deviation":
        case "percentile-calculator": {
          const nums = input
            .split(/[\s,;]+/)
            .map(Number)
            .filter((n) => !Number.isNaN(n));
          setOutput(statsSummary(nums));
          break;
        }
        default:
          setOutput(tryAutoProcess(variant, input));
      }
    } catch (e) {
      const message =
        e instanceof JsonToolError || e instanceof SyntaxError
          ? e.message
          : "Não foi possível processar a entrada.";
      setError(message);
      toast.error(message);
    }
  }, [input, inputB, variant]);

  React.useEffect(() => {
    run();
  }, [run]);

  return (
    <div className="space-y-4">
      <DropZone
        accept=".csv,.tsv,.json,text/plain"
        onFiles={(files) => void readAsText(files[0]!).then(setInput)}
      />
      <Textarea
        className="min-h-36 font-mono text-sm"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="Entrada"
      />
      {variant === "json-diff" ? (
        <Textarea
          className="min-h-28 font-mono text-sm"
          value={inputB}
          onChange={(e) => setInputB(e.target.value)}
          aria-label="Segundo JSON"
        />
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={run}>
          Processar
        </Button>
        {output ? <CopyButton text={output} /> : null}
        {output ? (
          <Button type="button" variant="secondary" onClick={() => downloadText(output, "saida.txt")}>
            Baixar
          </Button>
        ) : null}
      </div>
      {error ? <p className="text-destructive text-sm">{error}</p> : null}
      {output ? (
        <Card>
          <CardHeader>
            <CardTitle>Resultado</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted max-h-96 overflow-auto rounded-md p-3 font-mono text-xs whitespace-pre-wrap">
              {output}
            </pre>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function tryAutoProcess(variant: string, input: string): string {
  try {
    if (variant.includes("json")) return formatJson(input);
    if (variant.includes("csv")) return stringifyCsv(parseCsv(input));
  } catch {
    return `Modo ${variant}: cole dados válidos.`;
  }
  return `Modo ${variant}: cole dados válidos.`;
}

function unflattenObject(flat: Record<string, unknown>): unknown {
  const root: Record<string, unknown> = {};
  for (const [path, value] of Object.entries(flat)) {
    const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".");
    let cur: Record<string, unknown> = root;
    parts.forEach((part, idx) => {
      const last = idx === parts.length - 1;
      if (last) {
        cur[part] = value;
        return;
      }
      cur[part] ??= /^\d+$/.test(parts[idx + 1]!) ? [] : {};
      cur = cur[part] as Record<string, unknown>;
    });
  }
  return root;
}

function yamlToJson(yaml: string): string {
  const obj: Record<string, string> = {};
  for (const line of yaml.split("\n")) {
    const m = line.match(/^([^:#]+):\s*(.*)$/);
    if (m) obj[m[1]!.trim()] = m[2]!.trim();
  }
  return JSON.stringify(obj, null, 2);
}

function jsonToTs(data: unknown, name = "Root"): string {
  if (data === null) return `type ${name} = null;`;
  if (typeof data !== "object") return `type ${name} = ${typeof data};`;
  if (Array.isArray(data)) {
    const inner = jsonToTs(data[0] ?? "unknown", "Item").replace(/^type Item = /, "");
    return `type ${name} = ${inner}[];`;
  }
  const lines = Object.entries(data as Record<string, unknown>).map(
    ([k, v]) => `  ${JSON.stringify(k)}: ${tsType(v)};`,
  );
  return `type ${name} = {\n${lines.join("\n")}\n};`;
}

function tsType(v: unknown): string {
  if (v === null) return "null";
  if (Array.isArray(v)) return `${tsType(v[0])}[]`;
  return typeof v;
}

function simpleJsonPath(data: unknown, prefix: string): Record<string, unknown> {
  if (data !== null && typeof data === "object") {
    const out: Record<string, unknown> = { [prefix]: data };
    if (Array.isArray(data)) {
      data.forEach((item, i) => Object.assign(out, simpleJsonPath(item, `${prefix}[${i}]`)));
    } else {
      for (const [k, v] of Object.entries(data as Record<string, unknown>)) {
        Object.assign(out, simpleJsonPath(v, `${prefix}.${k}`));
      }
    }
    return out;
  }
  return { [prefix]: data };
}

function statsSummary(nums: number[]): string {
  if (!nums.length) return "Informe números separados por vírgula.";
  const sorted = [...nums].sort((a, b) => a - b);
  const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
  const variance = nums.reduce((s, n) => s + (n - mean) ** 2, 0) / nums.length;
  const std = Math.sqrt(variance);
  const p50 = sorted[Math.floor(sorted.length / 2)]!;
  return `n=${nums.length}\nMédia: ${mean}\nDesvio padrão: ${std}\nMediana (P50): ${p50}`;
}
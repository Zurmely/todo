import { useMemo, useState, type ComponentType } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { TextAreaTool } from "@/components/tools/islands/TextAreaTool";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { convertCase } from "@/lib/texto/case";
import {
  findReplace,
  invertText,
  removeAccents,
  removeEmptyLines,
  sortLines,
  splitString,
  truncateText,
  trimWhitespace,
} from "@/lib/texto/clean";
import { countText } from "@/lib/texto/count";
import { lineDiff } from "@/lib/texto/diff";
import {
  extractEmails,
  extractHashtags,
  extractMarkdownLinks,
  extractMentions,
  extractNumbers,
  extractPhoneNumbers,
  extractUrls,
} from "@/lib/texto/extract";
import { loremIpsum } from "@/lib/texto/lorem";
import { markdownToHtml, sanitizeToolHtml } from "@/lib/texto/markdown";
import {
  addDays,
  daysBetween,
  discountPrice,
  fromMeters,
  simpleInterest,
  tipTotal,
  convertMeters,
} from "@/lib/utilidades/calc";

export type ToolHandlerId = string;

type HandlerSpec = { component: ComponentType };

function StatsTool() {
  const [text, setText] = useState("");
  const stats = useMemo(() => countText(text), [text]);
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="stats-in">Texto</Label>
        <textarea
          id="stats-in"
          className="border-input bg-background min-h-40 w-full rounded-md border p-3 text-sm"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      {text.trim() ? (
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">Caracteres: {stats.characters}</Badge>
          <Badge variant="secondary">Sem espaços: {stats.charactersNoSpaces}</Badge>
          <Badge variant="secondary">Palavras: {stats.words}</Badge>
          <Badge variant="secondary">Linhas: {stats.lines}</Badge>
          <Badge variant="secondary">Frases: {stats.sentences}</Badge>
          <Badge variant="secondary">Parágrafos: {stats.paragraphs}</Badge>
          <Badge variant="secondary">Leitura ~{stats.readingMinutes} min</Badge>
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">Cole ou digite um texto para contar.</p>
      )}
    </div>
  );
}

function CaseConverterTool() {
  const [mode, setMode] = useState<Parameters<typeof convertCase>[1]>("upper");
  return (
    <motionCase mode={mode} setMode={setMode} />
  );
}

function motionCase({
  mode,
  setMode,
}: {
  mode: Parameters<typeof convertCase>[1];
  setMode: (m: Parameters<typeof convertCase>[1]) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["upper", "MAIÚSCULAS"],
            ["lower", "minúsculas"],
            ["title", "Título"],
            ["sentence", "Frase"],
            ["camel", "camelCase"],
            ["snake", "snake_case"],
            ["kebab", "kebab-case"],
          ] as const
        ).map(([value, label]) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={mode === value ? "default" : "outline"}
            onClick={() => setMode(value)}
          >
            {label}
          </Button>
        ))}
      </div>
      <TextAreaTool
        inputLabel="Texto original"
        outputLabel="Convertido"
        transform={(t) => convertCase(t, mode)}
      />
    </div>
  );
}

function LoremTool() {
  const [paragraphs, setParagraphs] = useState(3);
  const [out, setOut] = useState("");
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="space-y-2">
          <Label htmlFor="p-count">Parágrafos</Label>
          <Input
            id="p-count"
            type="number"
            min={1}
            max={20}
            value={paragraphs}
            onChange={(e) => setParagraphs(Number(e.target.value) || 1)}
            className="w-28"
          />
        </div>
        <Button type="button" onClick={() => setOut(loremIpsum(paragraphs))}>
          Gerar Lorem Ipsum
        </Button>
      </div>
      {out ? (
        <ResultPanel title="Texto gerado">
          <pre className="whitespace-pre-wrap text-sm">{out}</pre>
          <CopyButton text={out} />
        </ResultPanel>
      ) : null}
    </div>
  );
}

function FindReplaceTool() {
  const [input, setInput] = useState("");
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [all, setAll] = useState(true);
  const output = useMemo(
    () => (input && find ? findReplace(input, find, replace, all) : ""),
    [input, find, replace, all],
  );
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="fr-in">Texto</Label>
        <textarea
          id="fr-in"
          className="border-input bg-background min-h-32 w-full rounded-md border p-3 text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fr-find">Buscar</Label>
          <Input id="fr-find" value={find} onChange={(e) => setFind(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="fr-rep">Substituir por</Label>
          <Input id="fr-rep" value={replace} onChange={(e) => setReplace(e.target.value)} />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="fr-all" checked={all} onCheckedChange={(v) => setAll(v === true)} />
        <Label htmlFor="fr-all">Substituir todas as ocorrências</Label>
      </div>
      <ResultPanel title="Resultado">
        {output ? (
          <>
            <pre className="whitespace-pre-wrap text-sm">{output}</pre>
            <CopyButton text={output} />
          </>
        ) : null}
      </ResultPanel>
    </div>
  );
}

function DiffTool() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const lines = useMemo(() => lineDiff(left, right), [left, right]);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea
          aria-label="Texto A"
          className="border-input min-h-40 rounded-md border p-3 font-mono text-sm"
          value={left}
          onChange={(e) => setLeft(e.target.value)}
        />
        <textarea
          aria-label="Texto B"
          className="border-input min-h-40 rounded-md border p-3 font-mono text-sm"
          value={right}
          onChange={(e) => setRight(e.target.value)}
        />
      </div>
      <ResultPanel title="Diff linha a linha">
        <pre className="text-sm">
          {lines.map((line, i) => (
            <div
              key={i}
              className={
                line.type === "add"
                  ? "bg-green-500/10"
                  : line.type === "remove"
                    ? "bg-red-500/10"
                    : ""
              }
            >
              {line.type === "add" ? "+ " : line.type === "remove" ? "- " : "  "}
              {line.text}
            </div>
          ))}
        </pre>
      </ResultPanel>
    </div>
  );
}

function ExtractListTool({ extract }: { extract: (t: string) => string[] }) {
  return function Inner() {
    return (
      <TextAreaTool
        inputLabel="Texto"
        outputLabel="Itens encontrados"
        transform={(t) => extract(t).join("\n")}
        emptyMessage="Nenhum item encontrado."
      />
    );
  };
}

function MarkdownPreviewTool() {
  const [md, setMd] = useState("");
  const html = useMemo(() => sanitizeToolHtml(markdownToHtml(md)), [md]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="md">Markdown</Label>
        <textarea
          id="md"
          className="border-input min-h-64 w-full rounded-md border p-3 font-mono text-sm"
          value={md}
          onChange={(e) => setMd(e.target.value)}
        />
      </div>
      <div
        className="prose prose-sm dark:prose-invert border-input min-h-64 rounded-md border p-4"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

function RandomNumbersTool() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(5);
  const [out, setOut] = useState("");
  function generate() {
    if (max < min) {
      setOut("");
      return;
    }
    const nums: number[] = [];
    const buf = new Uint32Array(count);
    crypto.getRandomValues(buf);
    const span = max - min + 1;
    for (let i = 0; i < count; i++) {
      nums.push(min + (buf[i]! % span));
    }
    setOut(nums.join(", "));
  }
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label>Mínimo</Label>
          <Input type="number" value={min} onChange={(e) => setMin(Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <Label>Máximo</Label>
          <Input type="number" value={max} onChange={(e) => setMax(Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <Label>Quantidade</Label>
          <Input type="number" min={1} max={100} value={count} onChange={(e) => setCount(Number(e.target.value))} />
        </div>
      </div>
      <Button type="button" onClick={generate}>
        Gerar números
      </Button>
      {out ? (
        <ResultPanel title="Resultado">
          <p className="font-mono text-sm">{out}</p>
          <CopyButton text={out} />
        </ResultPanel>
      ) : null}
    </div>
  );
}

export const TOOL_HANDLERS: Record<string, HandlerSpec> = {
  "remove-accents": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Sem acentos" transform={removeAccents} />
    ),
  },
  "invert-text": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Invertido" transform={invertText} />
    ),
  },
  "trim-whitespace": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Espaços normalizados" transform={(t) => trimWhitespace(t, "collapse")} />
    ),
  },
  "remove-empty-lines": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Sem linhas vazias" transform={removeEmptyLines} />
    ),
  },
  "sort-lines-asc": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Linhas ordenadas (A→Z)" transform={(t) => sortLines(t, "asc")} />
    ),
  },
  "word-counter": { component: StatsTool },
  "character-counter": { component: StatsTool },
  "case-converter": { component: CaseConverterTool },
  "lorem-ipsum": { component: LoremTool },
  "find-replace": { component: FindReplaceTool },
  "text-diff": { component: DiffTool },
  "markdown-diff": { component: DiffTool },
  "markdown-preview": { component: MarkdownPreviewTool },
  "html-escape": {
    component: () => (
      <TextAreaTool
        inputLabel="Texto"
        outputLabel="HTML escapado"
        transform={(t) =>
          t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
        }
      />
    ),
  },
  "extract-emails": { component: ExtractListTool({ extract: extractEmails }) },
  "extract-urls": { component: ExtractListTool({ extract: extractUrls }) },
  "extract-phones": { component: ExtractListTool({ extract: extractPhoneNumbers }) },
  "extract-hashtags": { component: ExtractListTool({ extract: extractHashtags }) },
  "extract-mentions": { component: ExtractListTool({ extract: extractMentions }) },
  "extract-numbers": { component: ExtractListTool({ extract: extractNumbers }) },
  "extract-md-links": {
    component: () => (
      <TextAreaTool
        inputLabel="Markdown"
        outputLabel="Links"
        transform={(t) =>
          extractMarkdownLinks(t)
            .map((l) => `${l.label} → ${l.href}`)
            .join("\n")
        }
      />
    ),
  },
  "upper-lower": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="MAIÚSCULAS" transform={(t) => convertCase(t, "upper")} />
    ),
  },
  "truncate": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Até 140 caracteres" transform={(t) => truncateText(t, 140)} />
    ),
  },
  "split-comma": {
    component: () => (
      <TextAreaTool inputLabel="Lista separada por vírgula" outputLabel="Uma por linha" transform={(t) => splitString(t, ",").join("\n")} />
    ),
  },
  "random-numbers": { component: RandomNumbersTool },
  "date-diff": { component: DateDiffTool },
  "add-days": { component: AddDaysTool },
  "simple-interest": { component: SimpleInterestTool },
  "discount": { component: DiscountTool },
  "tip": { component: TipTool },
  "unit-length": { component: UnitLengthTool },
};

function DateDiffTool() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const out = useMemo(() => {
    if (!a || !b) return "";
    const d1 = new Date(a);
    const d2 = new Date(b);
    if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) return "Data inválida.";
    return `${daysBetween(d1, d2)} dias entre as datas`;
  }, [a, b]);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label>Data A</Label>
        <Input type="date" value={a} onChange={(e) => setA(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label>Data B</Label>
        <Input type="date" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      {out ? <p className="sm:col-span-2 text-sm">{out}</p> : null}
    </div>
  );
}

function AddDaysTool() {
  const [start, setStart] = useState("");
  const [days, setDays] = useState(7);
  const out = useMemo(() => {
    if (!start) return "";
    const d = new Date(start);
    if (Number.isNaN(d.getTime())) return "Data inválida.";
    return addDays(d, days).toISOString().slice(0, 10);
  }, [start, days]);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Data inicial</Label>
          <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Dias</Label>
          <Input type="number" value={days} onChange={(e) => setDays(Number(e.target.value))} />
        </div>
      </div>
      {out ? (
        <ResultPanel title="Nova data">
          <p>{out}</p>
          <CopyButton text={out} />
        </ResultPanel>
      ) : null}
    </div>
  );
}

function SimpleInterestTool() {
  const [p, setP] = useState(1000);
  const [r, setR] = useState(12);
  const [m, setM] = useState(12);
  const interest = simpleInterest(p, r, m);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label>Principal (R$)</Label>
          <Input type="number" value={p} onChange={(e) => setP(Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <Label>Taxa % a.a.</Label>
          <Input type="number" value={r} onChange={(e) => setR(Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <Label>Meses</Label>
          <Input type="number" value={m} onChange={(e) => setM(Number(e.target.value))} />
        </div>
      </div>
      <ResultPanel title="Juros simples">
        <p>R$ {interest.toFixed(2)}</p>
      </ResultPanel>
    </div>
  );
}

function DiscountTool() {
  const [price, setPrice] = useState(100);
  const [pct, setPct] = useState(10);
  const final = discountPrice(price, pct);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label>Preço (R$)</Label>
        <Input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
      </div>
      <div className="space-y-2">
        <Label>Desconto (%)</Label>
        <Input type="number" value={pct} onChange={(e) => setPct(Number(e.target.value))} />
      </div>
      <ResultPanel title="Preço final">
        <p>R$ {final.toFixed(2)}</p>
      </ResultPanel>
    </div>
  );
}

function TipTool() {
  const [bill, setBill] = useState(50);
  const [pct, setPct] = useState(10);
  const { tip, total } = tipTotal(bill, pct);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label>Conta (R$)</Label>
        <Input type="number" value={bill} onChange={(e) => setBill(Number(e.target.value))} />
      </div>
      <div className="space-y-2">
        <Label>Gorjeta (%)</Label>
        <Input type="number" value={pct} onChange={(e) => setPct(Number(e.target.value))} />
      </div>
      <div className="sm:col-span-2">
        <Badge variant="secondary">Gorjeta: R$ {tip.toFixed(2)}</Badge>{" "}
        <Badge variant="secondary">Total: R$ {total.toFixed(2)}</Badge>
      </div>
    </div>
  );
}

function UnitLengthTool() {
  const [value, setValue] = useState(1);
  const [from, setFrom] = useState<"m" | "km" | "cm" | "ft">("m");
  const [to, setTo] = useState<"m" | "km" | "cm" | "ft">("km");
  const out = fromMeters(convertMeters(value, from), to);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label>Valor</Label>
          <Input type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} />
        </div>
        <div className="space-y-2">
          <Label>De</Label>
          <Input value={from} onChange={(e) => setFrom(e.target.value as typeof from)} />
        </div>
        <div className="space-y-2">
          <Label>Para</Label>
          <Input value={to} onChange={(e) => setTo(e.target.value as typeof to)} />
        </div>
      </div>
      <p className="text-sm">
        {value} {from} ≈ {out.toPrecision(6)} {to}
      </p>
    </div>
  );
}
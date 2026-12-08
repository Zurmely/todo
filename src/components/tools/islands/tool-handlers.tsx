import { useEffect, useMemo, useState, type ComponentType } from "react";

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
  addFractions,
  ageYears,
  annualToHourly,
  average,
  bmi,
  bytesConvert,
  cagr,
  compoundInterest,
  daysBetween,
  discountPrice,
  electricityCostKwh,
  emiMonthly,
  factorial,
  formatEan13Payload,
  freelanceHourly,
  fromMeters,
  fuelCostBrl,
  gcd,
  hourlyToAnnual,
  inflationAdjusted,
  lcm,
  minutesBetweenTimes,
  safeEvalExpression,
  simpleInterest,
  tipTotal,
  tdeeMifflin,
  convertMeters,
} from "@/lib/utilidades/calc";
import { formatMarkdown, htmlToPlainMarkdown } from "@/lib/texto/html";
import {
  boldUnicode,
  bubbleText,
  fancyToPlain,
  italicUnicode,
  rot13,
  strikethroughText,
} from "@/lib/texto/fancy";
import { randomBrazilianNames } from "@/lib/texto/names";
import { numberToWordsPt } from "@/lib/texto/number-words";
import {
  countWordOccurrences,
  findDuplicateWords,
  reverseLines,
  uniqueLines,
} from "@/lib/texto/clean";
import { BATCH3_HANDLERS } from "@/components/tools/islands/batch3-handlers";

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
    <MotionCase mode={mode} setMode={setMode} />
  );
}

function MotionCase({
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
  "subtract-days": { component: SubtractDaysTool },
  "simple-interest": { component: SimpleInterestTool },
  "compound-interest": { component: CompoundInterestTool },
  "discount": { component: DiscountTool },
  "tip": { component: TipTool },
  "unit-length": { component: UnitLengthTool },
  "area-converter": { component: AreaConverterTool },
  "fancy-bold": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Negrito Unicode" transform={boldUnicode} />
    ),
  },
  "fancy-italic": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Itálico Unicode" transform={italicUnicode} />
    ),
  },
  "fancy-bubble": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Bolha" transform={bubbleText} />
    ),
  },
  "fancy-strike": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Tachado" transform={strikethroughText} />
    ),
  },
  "fancy-plain": {
    component: () => (
      <TextAreaTool inputLabel="Texto estilizado" outputLabel="Texto simples" transform={fancyToPlain} />
    ),
  },
  rot13: {
    component: () => <TextAreaTool inputLabel="Texto" outputLabel="ROT13" transform={rot13} />,
  },
  "gerador-nomes": { component: NamesGeneratorTool },
  "numero-extenso": { component: NumberWordsTool },
  "html-to-markdown": {
    component: () => (
      <TextAreaTool inputLabel="HTML" outputLabel="Markdown" transform={htmlToPlainMarkdown} />
    ),
  },
  "markdown-formatter": {
    component: () => (
      <TextAreaTool inputLabel="Markdown" outputLabel="Formatado" transform={formatMarkdown} />
    ),
  },
  "reverse-lines": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Linhas invertidas" transform={reverseLines} />
    ),
  },
  "unique-lines": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Linhas únicas" transform={uniqueLines} />
    ),
  },
  "duplicate-words": { component: DuplicateWordsTool },
  "word-occurrence": { component: WordOccurrenceTool },
  "char-info": { component: CharInfoTool },
  "spellcheck-text": { component: SpellcheckTool },
  "scientific-calc": { component: ScientificCalcTool },
  "bmi-calc": { component: BmiTool },
  "average-calc": { component: AverageTool },
  "bytes-converter": { component: BytesTool },
  "dice-roller": { component: DiceTool },
  "emi-calc": { component: EmiTool },
  "factorial-calc": { component: FactorialTool },
  "gcd-lcm": { component: GcdLcmTool },
  "age-calc": { component: AgeTool },
  "amount-words": { component: AmountWordsTool },
  "cagr-calc": { component: CagrTool },
  "tdee-calc": { component: TdeeTool },
  countdown: { component: CountdownTool },
  "duration-calc": { component: DurationTool },
  "fraction-calc": { component: FractionTool },
  "freelance-rate": { component: FreelanceTool },
  "fuel-cost": { component: FuelCostTool },
  "inflation-calc": { component: InflationTool },
  "salary-convert": { component: SalaryTool },
  "iso-format": { component: IsoTool },
  "electricity-cost": { component: ElectricityTool },
  "ean13-display": { component: Ean13Tool },
  ...BATCH3_HANDLERS,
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

function SubtractDaysTool() {
  const [start, setStart] = useState("");
  const [days, setDays] = useState(7);
  const out = useMemo(() => {
    if (!start) return "";
    const d = new Date(start);
    if (Number.isNaN(d.getTime())) return "Data inválida.";
    return addDays(d, -days).toISOString().slice(0, 10);
  }, [start, days]);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Data inicial</Label>
          <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Dias a subtrair</Label>
          <Input type="number" value={days} onChange={(e) => setDays(Number(e.target.value))} />
        </div>
      </div>
      {out ? <p>{out}</p> : null}
    </div>
  );
}

function CompoundInterestTool() {
  const [p, setP] = useState(1000);
  const [r, setR] = useState(10);
  const [y, setY] = useState(2);
  const interest = compoundInterest(p, r, y);
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="space-y-2">
        <Label>Principal</Label>
        <Input type="number" value={p} onChange={(e) => setP(Number(e.target.value))} />
      </div>
      <div className="space-y-2">
        <Label>Taxa % a.a.</Label>
        <Input type="number" value={r} onChange={(e) => setR(Number(e.target.value))} />
      </div>
      <div className="space-y-2">
        <Label>Anos</Label>
        <Input type="number" value={y} onChange={(e) => setY(Number(e.target.value))} />
      </div>
      <p className="sm:col-span-3 text-sm">Juros compostos: R$ {interest.toFixed(2)}</p>
    </div>
  );
}

function NamesGeneratorTool() {
  const [count, setCount] = useState(5);
  const [out, setOut] = useState("");
  return (
    <div className="space-y-4">
      <MotionNamesControls count={count} setCount={setCount} onGen={() => setOut(randomBrazilianNames(count).join("\n"))} />
      {out ? (
        <ResultPanel title="Nomes fictícios">
          <pre className="text-sm">{out}</pre>
          <p className="text-muted-foreground text-xs">Dados fictícios para testes. Não representam pessoas reais.</p>
          <CopyButton text={out} />
        </ResultPanel>
      ) : null}
    </div>
  );
}

function MotionNamesControls({
  count,
  setCount,
  onGen,
}: {
  count: number;
  setCount: (n: number) => void;
  onGen: () => void;
}) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="space-y-2">
        <Label>Quantidade</Label>
        <Input type="number" min={1} max={50} value={count} onChange={(e) => setCount(Number(e.target.value) || 1)} className="w-28" />
      </div>
      <Button type="button" onClick={onGen}>
        Gerar nomes
      </Button>
    </div>
  );
}

function NumberWordsTool() {
  const [raw, setRaw] = useState("123");
  const out = useMemo(() => {
    try {
      return numberToWordsPt(Number(raw));
    } catch {
      return "";
    }
  }, [raw]);
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Número inteiro</Label>
        <Input value={raw} onChange={(e) => setRaw(e.target.value)} />
      </div>
      {out ? (
        <ResultPanel title="Por extenso">
          <p>{out}</p>
          <CopyButton text={out} />
        </ResultPanel>
      ) : (
        <p className="text-muted-foreground text-sm">Informe um inteiro até 999.999.</p>
      )}
    </div>
  );
}

function DuplicateWordsTool() {
  return (
    <TextAreaTool
      inputLabel="Texto"
      outputLabel="Palavras repetidas"
      transform={(t) => findDuplicateWords(t).join("\n")}
    />
  );
}

function WordOccurrenceTool() {
  const [word, setWord] = useState("");
  const [text, setText] = useState("");
  const n = useMemo(() => (word && text ? countWordOccurrences(text, word) : 0), [word, text]);
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Palavra</Label>
        <Input value={word} onChange={(e) => setWord(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label>Texto</Label>
        <textarea className="border-input min-h-32 w-full rounded-md border p-3 text-sm" value={text} onChange={(e) => setText(e.target.value)} spellCheck lang="pt-BR" />
      </div>
      {word && text ? <p className="text-sm">Ocorrências: {n}</p> : null}
    </div>
  );
}

function CharInfoTool() {
  const [ch, setCh] = useState("A");
  const info = useMemo(() => {
    const c = [...ch][0];
    if (!c) return null;
    const code = c.codePointAt(0)!;
    return `Caractere: ${c}\nUnicode: U+${code.toString(16).toUpperCase().padStart(4, "0")}\nDecimal: ${code}`;
  }, [ch]);
  return (
    <div className="space-y-2">
      <Label>Caractere</Label>
      <Input value={ch} onChange={(e) => setCh(e.target.value)} maxLength={2} />
      {info ? <pre className="text-sm">{info}</pre> : null}
    </div>
  );
}

function SpellcheckTool() {
  return (
    <div className="space-y-2">
      <Label htmlFor="spell">Texto (ortografia do navegador)</Label>
      <textarea
        id="spell"
        spellCheck
        lang="pt-BR"
        className="border-input min-h-48 w-full rounded-md border p-3 text-sm"
        defaultValue=""
      />
      <p className="text-muted-foreground text-xs">Use o corretor integrado do seu navegador; nada é enviado ao servidor.</p>
    </div>
  );
}

function ScientificCalcTool() {
  const [expr, setExpr] = useState("2*(3+4)");
  const [out, setOut] = useState<string>("");
  return (
    <div className="space-y-4">
      <h2 className="sr-only">Calculadora científica</h2>
      <div className="space-y-2">
        <Label>Expressão</Label>
        <Input value={expr} onChange={(e) => setExpr(e.target.value)} className="font-mono" />
      </div>
      <Button
        type="button"
        onClick={() => {
          try {
            setOut(String(safeEvalExpression(expr)));
          } catch (e) {
            setOut(e instanceof Error ? e.message : "Erro");
          }
        }}
      >
        Calcular
      </Button>
      {out ? <p className="font-mono text-sm">= {out}</p> : null}
    </div>
  );
}

function BmiTool() {
  const [w, setW] = useState(70);
  const [h, setH] = useState(1.75);
  const v = bmi(w, h);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <MotionField label="Peso (kg)" value={w} onChange={setW} />
      <MotionField label="Altura (m)" value={h} onChange={setH} step="0.01" />
      <p className="sm:col-span-2">IMC: {v.toFixed(1)}</p>
    </div>
  );
}

function AverageTool() {
  const [raw, setRaw] = useState("10, 20, 30");
  const avg = useMemo(() => {
    const nums = raw.split(/[,;\s]+/).map(Number).filter((n) => !Number.isNaN(n));
    return average(nums);
  }, [raw]);
  return (
    <div className="space-y-2">
      <Label>Números (separados por vírgula)</Label>
      <Input value={raw} onChange={(e) => setRaw(e.target.value)} />
      <p>Média: {avg}</p>
    </div>
  );
}

function MotionField({
  label,
  value,
  onChange,
  step,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  step?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input type="number" step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

function BytesTool() {
  const [v, setV] = useState(1024);
  const mb = bytesConvert(v, "B", "MB");
  return (
    <div className="space-y-2">
      <Label>Bytes</Label>
      <Input type="number" value={v} onChange={(e) => setV(Number(e.target.value))} />
      <p>≈ {mb.toFixed(4)} MB</p>
    </div>
  );
}

function DiceTool() {
  const [sides, setSides] = useState(6);
  const [out, setOut] = useState("");
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Lados do dado</Label>
        <Input type="number" min={2} max={100} value={sides} onChange={(e) => setSides(Number(e.target.value))} />
      </div>
      <Button
        type="button"
        onClick={() => {
          const buf = new Uint32Array(1);
          crypto.getRandomValues(buf);
          setOut(String((buf[0]! % sides) + 1));
        }}
      >
        Rolar dado
      </Button>
      {out ? <p className="text-2xl">{out}</p> : null}
    </div>
  );
}

function EmiTool() {
  const [p, setP] = useState(100_000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(360);
  const emi = emiMonthly(p, rate, months);
  return (
    <MotionThree p={p} setP={setP} rate={rate} setRate={setRate} months={months} setMonths={setMonths} result={`Parcela: R$ ${emi.toFixed(2)}`} labels={["Valor financiado", "Taxa % a.a.", "Meses"]} />
  );
}

function FactorialTool() {
  const [n, setN] = useState(5);
  let out = "";
  try {
    out = String(factorial(n));
  } catch {
    out = "—";
  }
  return (
    <div className="space-y-2">
      <Label>n</Label>
      <Input type="number" min={0} max={170} value={n} onChange={(e) => setN(Number(e.target.value))} />
      <p>{n}! = {out}</p>
    </div>
  );
}

function GcdLcmTool() {
  const [a, setA] = useState(12);
  const [b, setB] = useState(18);
  return (
    <MotionThree p={a} setP={setA} rate={b} setRate={setB} months={0} setMonths={() => {}} result={`MDC: ${gcd(a, b)} · MMC: ${lcm(a, b)}`} labels={["a", "b", ""]} hideThird />
  );
}

function MotionThree({
  p,
  setP,
  rate,
  setRate,
  months,
  setMonths,
  result,
  labels,
  hideThird,
}: {
  p: number;
  setP: (n: number) => void;
  rate: number;
  setRate: (n: number) => void;
  months: number;
  setMonths: (n: number) => void;
  result: string;
  labels: string[];
  hideThird?: boolean;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <MotionField label={labels[0]!} value={p} onChange={setP} />
      <MotionField label={labels[1]!} value={rate} onChange={setRate} />
      {!hideThird ? <MotionField label={labels[2]!} value={months} onChange={setMonths} /> : null}
      <p className="sm:col-span-3 text-sm">{result}</p>
    </div>
  );
}

function AgeTool() {
  const [birth, setBirth] = useState("");
  const age = useMemo(() => {
    if (!birth) return null;
    const d = new Date(birth);
    if (Number.isNaN(d.getTime())) return null;
    return ageYears(d, new Date());
  }, [birth]);
  return (
    <div className="space-y-2">
      <Label>Data de nascimento</Label>
      <Input type="date" value={birth} onChange={(e) => setBirth(e.target.value)} />
      {age !== null ? <p>Idade: {age} anos</p> : null}
    </div>
  );
}

function AmountWordsTool() {
  const [raw, setRaw] = useState("1500");
  const words = useMemo(() => {
    try {
      return numberToWordsPt(Number(raw));
    } catch {
      return "";
    }
  }, [raw]);
  const line = words ? `${words} reais` : "";
  return (
    <div className="space-y-2">
      <Label>Valor (R$)</Label>
      <Input value={raw} onChange={(e) => setRaw(e.target.value)} />
      {line ? <p className="text-sm">{line}</p> : null}
    </div>
  );
}

function CagrTool() {
  const [begin, setBegin] = useState(1000);
  const [end, setEnd] = useState(1500);
  const [years, setYears] = useState(3);
  const rate = cagr(begin, end, years);
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <MotionField label="Valor inicial" value={begin} onChange={setBegin} />
      <MotionField label="Valor final" value={end} onChange={setEnd} />
      <MotionField label="Anos" value={years} onChange={setYears} />
      <p className="sm:col-span-3 text-sm">CAGR: {rate.toFixed(2)}% a.a.</p>
    </div>
  );
}

function TdeeTool() {
  const [w, setW] = useState(70);
  const [h, setH] = useState(175);
  const [age, setAge] = useState(30);
  const [male, setMale] = useState(true);
  const tdee = tdeeMifflin(w, h, age, male);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <MotionField label="Peso (kg)" value={w} onChange={setW} />
        <MotionField label="Altura (cm)" value={h} onChange={setH} />
        <MotionField label="Idade" value={age} onChange={setAge} />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox checked={male} onCheckedChange={(v) => setMale(v === true)} />
        Masculino
      </label>
      <p>TDEE estimado (sedentário): {tdee} kcal/dia</p>
    </div>
  );
}

function CountdownTool() {
  const [target, setTarget] = useState("");
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    if (!target) {
      setSeconds(null);
      return;
    }
    const tick = () => {
      const t = new Date(target).getTime();
      const diff = Math.max(0, Math.floor((t - Date.now()) / 1000));
      setSeconds(diff);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Data e hora alvo</Label>
        <Input type="datetime-local" value={target} onChange={(e) => setTarget(e.target.value)} />
      </div>
      {seconds !== null ? (
        <p className="font-mono text-2xl">
          {Math.floor(seconds / 3600)}:{String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:
          {String(seconds % 60).padStart(2, "0")}
        </p>
      ) : null}
    </div>
  );
}

function DurationTool() {
  const [a, setA] = useState("09:00");
  const [b, setB] = useState("17:30");
  const mins = minutesBetweenTimes(a, b);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label>Início</Label>
        <Input type="time" value={a} onChange={(e) => setA(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label>Fim</Label>
        <Input type="time" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <p className="sm:col-span-2 text-sm">
        {Number.isNaN(mins) ? "Horários inválidos." : `Duração: ${mins} minutos (${(mins / 60).toFixed(2)} h)`}
      </p>
    </div>
  );
}

function FractionTool() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(2);
  const [c, setC] = useState(1);
  const [d, setD] = useState(3);
  const line = addFractions(a, b, c, d);
  return (
    <div className="grid gap-4 sm:grid-cols-4">
      <MotionField label="a" value={a} onChange={setA} />
      <MotionField label="b" value={b} onChange={setB} />
      <MotionField label="c" value={c} onChange={setC} />
      <MotionField label="d" value={d} onChange={setD} />
      <p className="sm:col-span-4">
        {a}/{b} + {c}/{d} = {line}
      </p>
    </div>
  );
}

function FreelanceTool() {
  const [target, setTarget] = useState(8000);
  const [hours, setHours] = useState(128);
  const h = freelanceHourly(target, hours);
  return (
    <MotionThree
      p={target}
      setP={setTarget}
      rate={hours}
      setRate={setHours}
      months={0}
      setMonths={() => {}}
      result={`Hora: R$ ${h.toFixed(2)}`}
      labels={["Meta mensal (R$)", "Horas/mês", ""]}
      hideThird
    />
  );
}

function FuelCostTool() {
  const [km, setKm] = useState(100);
  const [cons, setCons] = useState(12);
  const [price, setPrice] = useState(6);
  const cost = fuelCostBrl(km, cons, price);
  return (
    <MotionThree
      p={km}
      setP={setKm}
      rate={cons}
      setRate={setCons}
      months={price}
      setMonths={setPrice}
      result={`Custo estimado: R$ ${cost.toFixed(2)}`}
      labels={["Distância (km)", "Consumo (L/100km)", "Preço (R$/L)"]}
    />
  );
}

function InflationTool() {
  const [amount, setAmount] = useState(100);
  const [pct, setPct] = useState(10);
  const v = inflationAdjusted(amount, pct);
  return (
    <MotionThree
      p={amount}
      setP={setAmount}
      rate={pct}
      setRate={setPct}
      months={0}
      setMonths={() => {}}
      result={`Valor ajustado: R$ ${v.toFixed(2)}`}
      labels={["Valor (R$)", "Inflação acumulada (%)", ""]}
      hideThird
    />
  );
}

function SalaryTool() {
  const [hourly, setHourly] = useState(50);
  const annual = hourlyToAnnual(hourly);
  const back = annualToHourly(annual);
  return (
    <div className="space-y-2">
      <Label>Salário por hora (R$)</Label>
      <Input type="number" value={hourly} onChange={(e) => setHourly(Number(e.target.value))} />
      <p className="text-sm">Anual (40h/sem): R$ {annual.toFixed(2)}</p>
      <p className="text-muted-foreground text-xs">Conversão inversa: R$ {back.toFixed(2)}/h</p>
    </div>
  );
}

function IsoTool() {
  const [raw, setRaw] = useState("");
  const iso = useMemo(() => {
    if (!raw) return new Date().toISOString();
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? "Data inválida" : d.toISOString();
  }, [raw]);
  return (
    <div className="space-y-2">
      <Label>Data/hora local (opcional)</Label>
      <Input type="datetime-local" value={raw} onChange={(e) => setRaw(e.target.value)} />
      <p className="break-all font-mono text-sm">{iso}</p>
      <CopyButton text={iso} />
    </div>
  );
}

function ElectricityTool() {
  const [kwh, setKwh] = useState(150);
  const [rate, setRate] = useState(0.85);
  const cost = electricityCostKwh(kwh, rate);
  return (
    <MotionThree
      p={kwh}
      setP={setKwh}
      rate={rate}
      setRate={setRate}
      months={0}
      setMonths={() => {}}
      result={`Conta: R$ ${cost.toFixed(2)}`}
      labels={["Consumo (kWh)", "Tarifa (R$/kWh)", ""]}
      hideThird
    />
  );
}

function Ean13Tool() {
  const [raw, setRaw] = useState("7891000100103");
  const out = formatEan13Payload(raw);
  return (
    <div className="space-y-2">
      <Label>Dígitos EAN</Label>
      <Input value={raw} onChange={(e) => setRaw(e.target.value)} className="font-mono" />
      <p className="font-mono text-sm">{out}</p>
      <CopyButton text={out} />
    </div>
  );
}

function AreaConverterTool() {
  const [sqm, setSqm] = useState(100);
  return (
    <div className="space-y-2">
      <Label>Metros quadrados</Label>
      <Input type="number" value={sqm} onChange={(e) => setSqm(Number(e.target.value))} />
      <p>{sqm} m² ≈ {(sqm / 10_000).toFixed(4)} hectares</p>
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
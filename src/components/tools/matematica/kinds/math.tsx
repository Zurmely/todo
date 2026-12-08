import { useState } from "react";

import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  areas,
  calculatePercent,
  fromRoman,
  gcdMany,
  lcmMany,
  primeFactors,
  ruleOfThree,
  toRoman,
  type AreaKind,
} from "@/lib/matematica";

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="space-y-6">{children}</div>;
}

function parseNums(text: string): number[] {
  return text
    .split(/[\s,;]+/)
    .map((s) => Number(s.replace(",", ".")))
    .filter((n) => Number.isFinite(n));
}

export function MdcTool() {
  const [text, setText] = useState("12, 18, 24");
  const [out, setOut] = useState<number | null>(null);
  return (
    <Shell>
      <div className="space-y-3 rounded-lg border p-4">
        <Label>Inteiros (separados por vírgula)</Label>
        <Textarea value={text} onChange={(e) => setText(e.target.value)} />
        <Button type="button" onClick={() => setOut(gcdMany(parseNums(text)))}>
          Calcular MDC
        </Button>
      </div>
      {out !== null ? <ResultPanel title="MDC">{out}</ResultPanel> : null}
    </Shell>
  );
}

export function MmcTool() {
  const [text, setText] = useState("4, 6, 8");
  const [out, setOut] = useState<number | null>(null);
  return (
    <Shell>
      <div className="space-y-3 rounded-lg border p-4">
        <Textarea value={text} onChange={(e) => setText(e.target.value)} />
        <Button type="button" onClick={() => setOut(lcmMany(parseNums(text)))}>
          Calcular MMC
        </Button>
      </div>
      {out !== null ? <ResultPanel title="MMC">{out}</ResultPanel> : null}
    </Shell>
  );
}

export function PorcentagemTool() {
  const [mode, setMode] = useState<"of" | "change" | "what-percent">("of");
  const [a, setA] = useState("10");
  const [b, setB] = useState("200");
  const [out, setOut] = useState<number | null>(null);
  return (
    <Shell>
      <div className="space-y-3 rounded-lg border p-4">
        <Select value={mode} onValueChange={(v) => setMode(v as typeof mode)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="of">X% de Y</SelectItem>
            <SelectItem value="change">Variação % entre A e B</SelectItem>
            <SelectItem value="what-percent">A é quantos % de B</SelectItem>
          </SelectContent>
        </Select>
        <Input value={a} onChange={(e) => setA(e.target.value)} />
        <Input value={b} onChange={(e) => setB(e.target.value)} />
        <Button
          type="button"
          onClick={() => setOut(calculatePercent(mode, Number(a), Number(b)))}
        >
          Calcular
        </Button>
      </div>
      {out !== null ? <ResultPanel title="Resultado">{out}</ResultPanel> : null}
    </Shell>
  );
}

export function RomanosTool() {
  const [mode, setMode] = useState<"to" | "from">("to");
  const [value, setValue] = useState("2026");
  const [out, setOut] = useState("");
  return (
    <Shell>
      <div className="space-y-3 rounded-lg border p-4">
        <Select value={mode} onValueChange={(v) => setMode(v as typeof mode)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="to">Arábico → Romano</SelectItem>
            <SelectItem value="from">Romano → Arábico</SelectItem>
          </SelectContent>
        </Select>
        <Input value={value} onChange={(e) => setValue(e.target.value)} />
        <Button
          type="button"
          onClick={() => {
            if (mode === "to") setOut(String(toRoman(Number(value)) ?? "Inválido"));
            else setOut(String(fromRoman(value) ?? "Inválido"));
          }}
        >
          Converter
        </Button>
      </div>
      {out ? <ResultPanel title="Resultado">{out}</ResultPanel> : null}
    </Shell>
  );
}

export function RegraTresTool() {
  const [kind, setKind] = useState<"direct" | "inverse">("direct");
  const [a, setA] = useState("2");
  const [b, setB] = useState("4");
  const [c, setC] = useState("10");
  const [out, setOut] = useState<number | null>(null);
  return (
    <Shell>
      <div className="space-y-3 rounded-lg border p-4">
        <Select value={kind} onValueChange={(v) => setKind(v as typeof kind)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="direct">Direta</SelectItem>
            <SelectItem value="inverse">Inversa</SelectItem>
          </SelectContent>
        </Select>
        <Input placeholder="A" value={a} onChange={(e) => setA(e.target.value)} />
        <Input placeholder="B" value={b} onChange={(e) => setB(e.target.value)} />
        <Input placeholder="C" value={c} onChange={(e) => setC(e.target.value)} />
        <Button
          type="button"
          onClick={() => setOut(ruleOfThree(kind, Number(a), Number(b), Number(c)))}
        >
          Calcular X
        </Button>
      </div>
      {out !== null ? <ResultPanel title="X">{out}</ResultPanel> : null}
    </Shell>
  );
}

export function FatorarTool() {
  const [n, setN] = useState("60");
  const [out, setOut] = useState("");
  return (
    <Shell>
      <div className="space-y-3 rounded-lg border p-4">
        <Input value={n} onChange={(e) => setN(e.target.value)} />
        <Button
          type="button"
          onClick={() => {
            const f = primeFactors(Number(n));
            setOut(f ? f.join(" × ") : "Número inválido");
          }}
        >
          Fatorar
        </Button>
      </div>
      {out ? <ResultPanel title="Fatores">{out}</ResultPanel> : null}
    </Shell>
  );
}

const AREA_CONFIG: Record<
  string,
  { kind: AreaKind; fields: { key: string; label: string }[] }
> = {
  "area-circulo": { kind: "circulo", fields: [{ key: "r", label: "Raio" }] },
  "area-quadrado": { kind: "quadrado", fields: [{ key: "l", label: "Lado" }] },
  "area-retangulo": {
    kind: "retangulo",
    fields: [
      { key: "a", label: "Base" },
      { key: "b", label: "Altura" },
    ],
  },
  "area-triangulo": {
    kind: "triangulo",
    fields: [
      { key: "b", label: "Base" },
      { key: "h", label: "Altura" },
    ],
  },
  "area-trapezio": {
    kind: "trapezio",
    fields: [
      { key: "B", label: "Base maior" },
      { key: "b", label: "Base menor" },
      { key: "h", label: "Altura" },
    ],
  },
  "area-paralelogramo": {
    kind: "paralelogramo",
    fields: [
      { key: "b", label: "Base" },
      { key: "h", label: "Altura" },
    ],
  },
  "area-losango": {
    kind: "losango",
    fields: [
      { key: "D", label: "Diagonal maior" },
      { key: "d", label: "Diagonal menor" },
    ],
  },
  "area-elipse": {
    kind: "elipse",
    fields: [
      { key: "a", label: "Semi-eixo a" },
      { key: "b", label: "Semi-eixo b" },
    ],
  },
  "area-hexagono": { kind: "hexagono", fields: [{ key: "l", label: "Lado" }] },
  "area-pentagono": { kind: "pentagono", fields: [{ key: "l", label: "Lado" }] },
  "area-poligono": {
    kind: "poligonoRegular",
    fields: [
      { key: "n", label: "Nº de lados" },
      { key: "l", label: "Lado" },
    ],
  },
  "area-coroa": {
    kind: "coroaCircular",
    fields: [
      { key: "R", label: "Raio externo" },
      { key: "r", label: "Raio interno" },
    ],
  },
  "area-setor": {
    kind: "setorCircular",
    fields: [
      { key: "r", label: "Raio" },
      { key: "graus", label: "Ângulo (graus)" },
    ],
  },
};

export function AreaTool({ slug }: { slug: string }) {
  const cfg = AREA_CONFIG[slug];
  const [vals, setVals] = useState<Record<string, string>>({});
  const [out, setOut] = useState<number | null>(null);
  if (!cfg) return null;

  const compute = () => {
    const nums = cfg.fields.map((f) => Number(vals[f.key]?.replace(",", ".")));
    const fn = areas[cfg.kind] as (...args: number[]) => number | null;
    setOut(fn(...nums));
  };

  return (
    <Shell>
      <div className="space-y-3 rounded-lg border p-4">
        {cfg.fields.map((f) => (
          <div key={f.key}>
            <Label>{f.label}</Label>
            <Input
              className="mt-2"
              value={vals[f.key] ?? ""}
              onChange={(e) => setVals((v) => ({ ...v, [f.key]: e.target.value }))}
            />
          </div>
        ))}
        <Button type="button" onClick={compute}>
          Calcular área
        </Button>
      </div>
      {out !== null ? <ResultPanel title="Área">{out}</ResultPanel> : null}
    </Shell>
  );
}
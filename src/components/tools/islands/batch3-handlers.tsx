import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { TextAreaTool } from "@/components/tools/islands/TextAreaTool";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trimWhitespace, uniqueLines, reverseLines } from "@/lib/texto/clean";
import {
  markdownToc,
  markdownToHtmlSafe,
  normalizeLineBreaks,
  shuffleLines,
  smallCapsText,
  smartQuotesToStraight,
  stripHtmlTags,
  SYMBOLS_COPY,
  upsideDownText,
} from "@/lib/texto/extra";
import { sanitizeToolHtml } from "@/lib/texto/markdown";
import { emiMonthly, formatEan13Payload } from "@/lib/utilidades/calc";
import {
  celsiusToF,
  fahrenheitToC,
  formatUpcA,
  formatWifiQr,
  isPrime,
  kelvinFromC,
  kmhToMph,
  kmhToMs,
  kgToLb,
  litersToGalUS,
  megapixels,
  modulo,
  percentageChange,
  proportionSolve,
  quadraticRoots,
  randomHexColor,
  relativeTimePt,
  roi,
  ruleOf72,
  runningPaceMinPerKm,
  savingsGoalMonthly,
  sipFutureValue,
  splitBill,
  unitPrice,
  vatAdd,
  vatRemove,
  weightedAverage,
  workingDaysBetween,
  isoWeekNumber,
} from "@/lib/utilidades/extra-calc";

type HandlerSpec = { component: ComponentType };

function NumField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

function MarkdownHtmlTool() {
  const [md, setMd] = useState("");
  const html = useMemo(() => (md.trim() ? sanitizeToolHtml(markdownToHtmlSafe(md)) : ""), [md]);
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Markdown</Label>
        <textarea
          className="border-input bg-background min-h-40 w-full rounded-md border p-3 text-sm"
          value={md}
          onChange={(e) => setMd(e.target.value)}
        />
      </div>
      {html ? (
        <ResultPanel title="HTML">
          <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
          <CopyButton text={html} />
        </ResultPanel>
      ) : null}
    </div>
  );
}

function ModCalcTool() {
  const [a, setA] = useState(10);
  const [b, setB] = useState(3);
  let out = "";
  try {
    out = String(modulo(a, b));
  } catch (e) {
    out = e instanceof Error ? e.message : "Erro";
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumField label="Dividendo" value={a} onChange={setA} />
      <NumField label="Divisor" value={b} onChange={setB} />
      <p className="sm:col-span-2 text-sm">Resto: {out}</p>
    </div>
  );
}

function LoanCalcTool() {
  const [p, setP] = useState(100_000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(360);
  const parcel = emiMonthly(p, rate, months);
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <NumField label="Valor (R$)" value={p} onChange={setP} />
      <NumField label="Taxa % a.a." value={rate} onChange={setRate} />
      <NumField label="Meses" value={months} onChange={setMonths} />
      <p className="sm:col-span-3 text-sm">Parcela: R$ {parcel.toFixed(2)}</p>
    </div>
  );
}

function RandomPickerTool() {
  const [text, setText] = useState("");
  const [picked, setPicked] = useState("");
  const items = text.split("\n").map((l) => l.trim()).filter(Boolean);
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Um item por linha</Label>
        <textarea
          className="border-input bg-background min-h-32 w-full rounded-md border p-3 text-sm"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <Button type="button" disabled={!items.length} onClick={() => setPicked(items[Math.floor(Math.random() * items.length)]!)}>
        Sortear
      </Button>
      {picked ? <p className="font-medium">{picked}</p> : null}
    </div>
  );
}

function StopwatchTool() {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);
  const ref = useRef(0);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setMs((m) => m + 10), 10);
    return () => window.clearInterval(id);
  }, [running]);
  const disp = `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}.${String(Math.floor((ms % 1000) / 10)).padStart(2, "0")}`;
  return (
    <div className="space-y-4">
      <p className="font-mono text-3xl">{disp}</p>
      <div className="flex gap-2">
        <Button type="button" onClick={() => setRunning(true)}>Iniciar</Button>
        <Button type="button" variant="secondary" onClick={() => setRunning(false)}>Pausar</Button>
        <Button type="button" variant="outline" onClick={() => { setRunning(false); setMs(0); ref.current = 0; }}>Zerar</Button>
      </div>
    </div>
  );
}

function PomodoroTool() {
  const [work, setWork] = useState(25);
  const [breakM, setBreakM] = useState(5);
  const [left, setLeft] = useState(25 * 60);
  const [phase, setPhase] = useState<"work" | "break">("work");
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on || left <= 0) return;
    const id = window.setInterval(() => setLeft((s) => s - 1), 1000);
    return () => window.clearInterval(id);
  }, [on, left]);
  useEffect(() => {
    if (left > 0) return;
    const next = phase === "work" ? "break" : "work";
    setPhase(next);
    setLeft((next === "work" ? work : breakM) * 60);
  }, [left, phase, work, breakM]);
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{phase === "work" ? "Foco" : "Pausa"} — {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumField label="Minutos foco" value={work} onChange={setWork} />
        <NumField label="Minutos pausa" value={breakM} onChange={setBreakM} />
      </div>
      <Button type="button" onClick={() => setOn((v) => !v)}>{on ? "Pausar" : "Iniciar"}</Button>
    </div>
  );
}

function MetronomeTool() {
  const [bpm, setBpm] = useState(120);
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!on) return;
    const ctx = ctxRef.current ?? new AudioContext();
    ctxRef.current = ctx;
    const interval = (60 / bpm) * 1000;
    const id = window.setInterval(() => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.value = 0.08;
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.05);
    }, interval);
    return () => window.clearInterval(id);
  }, [on, bpm]);
  return (
    <div className="space-y-4">
      <NumField label="BPM" value={bpm} onChange={setBpm} />
      <Button type="button" onClick={() => setOn((v) => !v)}>{on ? "Parar" : "Iniciar"}</Button>
    </div>
  );
}

function ToneGenTool() {
  const [hz, setHz] = useState(440);
  const play = () => {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    o.frequency.value = hz;
    o.connect(ctx.destination);
    o.start();
    window.setTimeout(() => { o.stop(); void ctx.close(); }, 1200);
  };
  return (
    <div className="space-y-4">
      <NumField label="Frequência (Hz)" value={hz} onChange={setHz} />
      <Button type="button" onClick={play}>Tocar 1,2s</Button>
    </div>
  );
}

function NoiseColorsTool() {
  const play = (color: "white" | "pink" | "brown") => {
    const ctx = new AudioContext();
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (color === "white") data[i] = white;
      else if (color === "pink") {
        last = 0.98 * last + white * 0.02;
        data[i] = last;
      } else {
        last = (last + 0.02 * white) / 1.02;
        data[i] = last;
      }
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);
    src.start();
    window.setTimeout(() => { src.stop(); void ctx.close(); }, 3000);
  };
  return (
    <div className="flex flex-wrap gap-2">
      <Button type="button" onClick={() => play("white")}>Branco</Button>
      <Button type="button" onClick={() => play("pink")}>Rosa</Button>
      <Button type="button" onClick={() => play("brown")}>Marrom</Button>
    </div>
  );
}

function MeuOsTool() {
  const nav = typeof navigator !== "undefined" ? navigator : null;
  const lines = nav
    ? [`userAgent: ${nav.userAgent}`, `platform: ${nav.platform}`, `idiomas: ${nav.languages?.join(", ") ?? nav.language}`, `núcleos: ${nav.hardwareConcurrency ?? "?"}`]
    : [];
  return (
    <ResultPanel title="Sistema">
      <pre className="whitespace-pre-wrap text-xs">{lines.join("\n")}</pre>
    </ResultPanel>
  );
}

function MeuIpTool() {
  return (
    <p className="text-muted-foreground text-sm">
      Para privacidade, não consultamos servidores externos. Use conexão local do navegador; endereço público não é obtido aqui. Veja também a ferramenta Browser Info em Desenvolvedor.
    </p>
  );
}

function QrScannerTool() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [msg, setMsg] = useState("Permita a câmera para ler QR codes.");
  useEffect(() => {
    let stream: MediaStream | null = null;
    let cancelled = false;
    const Det = (window as unknown as { BarcodeDetector?: new (opts: { formats: string[] }) => { detect: (v: HTMLVideoElement) => Promise<{ rawValue: string }[]> } }).BarcodeDetector;
    if (!Det) {
      setMsg("BarcodeDetector não suportado neste navegador.");
      return;
    }
    void (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        if (cancelled) return;
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        await video.play();
        const det = new Det({ formats: ["qr_code"] });
        const tick = async () => {
          if (cancelled) return;
          try {
            const codes = await det.detect(video);
            if (codes[0]?.rawValue) setMsg(codes[0].rawValue);
          } catch { /* skip frame */ }
          requestAnimationFrame(() => void tick());
        };
        void tick();
      } catch {
        setMsg("Não foi possível acessar a câmera.");
      }
    })();
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);
  return (
    <div className="space-y-4">
      <video ref={videoRef} className="max-h-64 w-full rounded-md bg-black" muted playsInline />
      <p className="font-mono text-sm break-all">{msg}</p>
    </div>
  );
}

function SymbolsCopyTool() {
  return (
    <ResultPanel title="Símbolos">
      <p className="text-lg tracking-wide">{SYMBOLS_COPY}</p>
      <CopyButton text={SYMBOLS_COPY} />
    </ResultPanel>
  );
}

function WifiQrTool() {
  const [ssid, setSsid] = useState("");
  const [pass, setPass] = useState("");
  const payload = ssid ? formatWifiQr(ssid, pass) : "";
  return (
    <div className="space-y-4">
      <MotionTextFields ssid={ssid} setSsid={setSsid} pass={pass} setPass={setPass} />
      {payload ? (
        <ResultPanel title="Payload WIFI">
          <p className="font-mono text-sm break-all">{payload}</p>
          <CopyButton text={payload} />
          <p className="text-muted-foreground mt-2 text-xs">Cole no gerador de QR Code em Utilidades.</p>
        </ResultPanel>
      ) : null}
    </div>
  );
}

function MotionTextFields({
  ssid,
  setSsid,
  pass,
  setPass,
}: {
  ssid: string;
  setSsid: (s: string) => void;
  pass: string;
  setPass: (s: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label>SSID</Label>
        <Input value={ssid} onChange={(e) => setSsid(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label>Senha</Label>
        <Input type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
      </div>
    </div>
  );
}

function WorldClockTool() {
  const zones = ["America/Sao_Paulo", "UTC", "America/New_York", "Europe/London", "Asia/Tokyo"];
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <ul className="space-y-2 text-sm">
      {zones.map((z) => (
        <li key={z}>
          <span className="font-medium">{z}:</span>{" "}
          {now.toLocaleString("pt-BR", { timeZone: z, hour: "2-digit", minute: "2-digit", second: "2-digit" })}
        </li>
      ))}
    </ul>
  );
}

function TzConvertTool() {
  const [when, setWhen] = useState("");
  const [from, setFrom] = useState("America/Sao_Paulo");
  const [to, setTo] = useState("UTC");
  const out = useMemo(() => {
    if (!when) return "";
    const d = new Date(when);
    if (Number.isNaN(d.getTime())) return "Data inválida";
    const fmt = d.toLocaleString("pt-BR", { timeZone: to });
    return `${from} → ${to}: ${fmt}`;
  }, [when, from, to]);
  return (
    <div className="space-y-4">
      <Input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
      <Input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Fuso origem IANA" />
      <Input value={to} onChange={(e) => setTo(e.target.value)} placeholder="Fuso destino IANA" />
      {out ? <p className="text-sm">{out}</p> : null}
    </div>
  );
}

function WorkingDaysTool() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const n = a && b ? workingDaysBetween(new Date(a), new Date(b)) : null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label>Início</Label>
        <Input type="date" value={a} onChange={(e) => setA(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label>Fim</Label>
        <Input type="date" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      {n !== null ? <p className="sm:col-span-2 text-sm">{n} dias úteis (seg–sex)</p> : null}
    </div>
  );
}

export const BATCH3_HANDLERS: Record<string, HandlerSpec> = {
  "markdown-to-html": { component: MarkdownHtmlTool },
  "markdown-toc": {
    component: () => (
      <TextAreaTool inputLabel="Markdown" outputLabel="Sumário" transform={markdownToc} />
    ),
  },
  "trim-collapse": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Sem espaços extras" transform={(t) => trimWhitespace(t, "collapse")} />
    ),
  },
  "shuffle-lines": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Linhas embaralhadas" transform={shuffleLines} />
    ),
  },
  "strip-html": {
    component: () => (
      <TextAreaTool inputLabel="HTML" outputLabel="Texto" transform={stripHtmlTags} />
    ),
  },
  "smart-quotes": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Aspas retas" transform={smartQuotesToStraight} />
    ),
  },
  "small-caps": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Small caps" transform={smallCapsText} />
    ),
  },
  "upside-down": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Invertido" transform={upsideDownText} />
    ),
  },
  "line-break-normalize": {
    component: () => <LineBreakNormalizeTool />,
  },
  "symbols-copy": { component: SymbolsCopyTool },
  "loan-calc": { component: LoanCalcTool },
  "mod-calc": { component: ModCalcTool },
  "log-calc": { component: LogCalcTool },
  "pct-change": { component: PctChangeTool },
  "prime-check": { component: PrimeCheckTool },
  proportion: { component: ProportionTool },
  quadratic: { component: QuadraticTool },
  "random-color": { component: RandomColorTool },
  "random-picker": { component: RandomPickerTool },
  "ratio-calc": { component: RatioTool },
  "relative-time": { component: RelativeTimeTool },
  "resolution-calc": { component: ResolutionTool },
  "roi-calc": { component: RoiTool },
  "rule-72": { component: Rule72Tool },
  "running-pace": { component: RunningPaceTool },
  "savings-goal": { component: SavingsGoalTool },
  "sip-calc": { component: SipTool },
  "speed-convert": { component: SpeedConvertTool },
  "split-bill": { component: SplitBillTool },
  stopwatch: { component: StopwatchTool },
  pomodoro: { component: PomodoroTool },
  metronome: { component: MetronomeTool },
  "meu-os": { component: MeuOsTool },
  "meu-ip": { component: MeuIpTool },
  "temp-convert": { component: TempConvertTool },
  "tz-convert": { component: TzConvertTool },
  "tone-gen": { component: ToneGenTool },
  "unit-price": { component: UnitPriceTool },
  "upc-a": { component: UpcTool },
  "vat-calc": { component: VatTool },
  "volume-convert": { component: VolumeTool },
  "weight-convert": { component: WeightTool },
  "week-number": { component: WeekNumberTool },
  "weighted-avg": { component: WeightedAvgTool },
  "noise-colors": { component: NoiseColorsTool },
  "wifi-qr": { component: WifiQrTool },
  "working-days": { component: WorkingDaysTool },
  "world-clock": { component: WorldClockTool },
  "qr-scanner": { component: QrScannerTool },
  "unique-lines": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Linhas únicas" transform={uniqueLines} />
    ),
  },
  "reverse-lines": {
    component: () => (
      <TextAreaTool inputLabel="Texto" outputLabel="Linhas invertidas" transform={reverseLines} />
    ),
  },
};

function LineBreakNormalizeTool() {
  const [text, setText] = useState("");
  const [spaces, setSpaces] = useState(false);
  const out = normalizeLineBreaks(text, spaces);
  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={spaces} onChange={(e) => setSpaces(e.target.checked)} />
        Trocar quebras por espaços
      </label>
      <textarea className="border-input min-h-32 w-full rounded-md border p-3 text-sm" value={text} onChange={(e) => setText(e.target.value)} />
      {text ? <ResultPanel title="Resultado"><pre className="text-sm whitespace-pre-wrap">{out}</pre></ResultPanel> : null}
    </div>
  );
}

function LogCalcTool() {
  const [x, setX] = useState(10);
  return (
    <div className="space-y-2">
      <NumField label="x" value={x} onChange={setX} />
      <p className="text-sm">ln(x)={x > 0 ? Math.log(x).toFixed(4) : "—"}, log10={x > 0 ? Math.log10(x).toFixed(4) : "—"}</p>
    </div>
  );
}

function PctChangeTool() {
  const [a, setA] = useState(100);
  const [b, setB] = useState(120);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumField label="De" value={a} onChange={setA} />
      <NumField label="Para" value={b} onChange={setB} />
      <p className="sm:col-span-2 text-sm">Variação: {percentageChange(a, b).toFixed(2)}%</p>
    </div>
  );
}

function PrimeCheckTool() {
  const [n, setN] = useState(17);
  return (
    <div className="space-y-2">
      <NumField label="n" value={n} onChange={setN} />
      <p className="text-sm">{isPrime(n) ? "É primo" : "Não é primo"}</p>
    </div>
  );
}

function ProportionTool() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(10);
  let x = "";
  try {
    x = proportionSolve(a, b, c).toFixed(4);
  } catch (e) {
    x = e instanceof Error ? e.message : "?";
  }
  return (
    <MotionProportion a={a} b={b} c={c} setA={setA} setB={setB} setC={setC} x={x} />
  );
}

function MotionProportion(props: {
  a: number;
  b: number;
  c: number;
  setA: (n: number) => void;
  setB: (n: number) => void;
  setC: (n: number) => void;
  x: string;
}) {
  return (
    <div className="space-y-2">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumField label="a" value={props.a} onChange={props.setA} />
        <NumField label="b" value={props.b} onChange={props.setB} />
        <NumField label="c" value={props.c} onChange={props.setC} />
      </div>
      <p className="text-sm">
        a/b = c/x → x = {props.x}
      </p>
    </div>
  );
}

function QuadraticTool() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-3);
  const [c, setC] = useState(2);
  let out = "";
  try {
    out = quadraticRoots(a, b, c);
  } catch (e) {
    out = e instanceof Error ? e.message : "?";
  }
  return (
    <div className="space-y-2">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumField label="a" value={a} onChange={setA} />
        <NumField label="b" value={b} onChange={setB} />
        <NumField label="c" value={c} onChange={setC} />
      </div>
      <p className="text-sm">{out}</p>
    </div>
  );
}

function RandomColorTool() {
  const [hex, setHex] = useState(randomHexColor);
  return (
    <div className="space-y-4">
      <div className="h-16 rounded-md border" style={{ background: hex }} />
      <p className="font-mono">{hex}</p>
      <Button type="button" onClick={() => setHex(randomHexColor())}>Nova cor</Button>
    </div>
  );
}

function RatioTool() {
  const [a, setA] = useState(16);
  const [b, setB] = useState(9);
  const g = gcdSimple(a, b);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumField label="a" value={a} onChange={setA} />
      <NumField label="b" value={b} onChange={setB} />
      <p className="sm:col-span-2 text-sm">Razão simplificada: {a / g}:{b / g}</p>
    </div>
  );
}

function gcdSimple(x: number, y: number): number {
  x = Math.abs(x);
  y = Math.abs(y);
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

function RelativeTimeTool() {
  const [when, setWhen] = useState("");
  const out = when ? relativeTimePt(new Date(when), new Date()) : "";
  return (
    <div className="space-y-2">
      <Input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
      {out ? <p className="text-sm">{out}</p> : null}
    </div>
  );
}

function ResolutionTool() {
  const [w, setW] = useState(1920);
  const [h, setH] = useState(1080);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumField label="Largura" value={w} onChange={setW} />
      <NumField label="Altura" value={h} onChange={setH} />
      <p className="sm:col-span-2 text-sm">{megapixels(w, h).toFixed(2)} MP, proporção {(w / h).toFixed(2)}:1</p>
    </div>
  );
}

function RoiTool() {
  const [gain, setGain] = useState(1500);
  const [cost, setCost] = useState(1000);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumField label="Retorno (R$)" value={gain} onChange={setGain} />
      <NumField label="Custo (R$)" value={cost} onChange={setCost} />
      <p className="sm:col-span-2 text-sm">ROI: {roi(gain, cost).toFixed(2)}%</p>
    </div>
  );
}

function Rule72Tool() {
  const [r, setR] = useState(8);
  return (
    <MotionRule72 r={r} setR={setR} years={ruleOf72(r)} />
  );
}

function MotionRule72({ r, setR, years }: { r: number; setR: (n: number) => void; years: number }) {
  return (
    <MotionSimpleCalc r={r} setR={setR} label="Taxa % a.a." out={`≈ ${years.toFixed(1)} anos para dobrar`} />
  );
}

function MotionSimpleCalc({
  r,
  setR,
  label,
  out,
}: {
  r: number;
  setR: (n: number) => void;
  label: string;
  out: string;
}) {
  return (
    <div className="space-y-2">
      <NumField label={label} value={r} onChange={setR} />
      <p className="text-sm">{out}</p>
    </div>
  );
}

function RunningPaceTool() {
  const [km, setKm] = useState(5);
  const [min, setMin] = useState(30);
  const pace = runningPaceMinPerKm(km, min);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumField label="Km" value={km} onChange={setKm} />
      <NumField label="Minutos" value={min} onChange={setMin} />
      <p className="sm:col-span-2 text-sm">{pace.toFixed(2)} min/km</p>
    </div>
  );
}

function SavingsGoalTool() {
  const [t, setT] = useState(10_000);
  const [m, setM] = useState(12);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumField label="Meta R$" value={t} onChange={setT} />
      <NumField label="Meses" value={m} onChange={setM} />
      <p className="sm:col-span-2 text-sm">Por mês: R$ {savingsGoalMonthly(t, m).toFixed(2)}</p>
    </div>
  );
}

function SipTool() {
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(10);
  const [months, setMonths] = useState(120);
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <NumField label="Mensal R$" value={monthly} onChange={setMonthly} />
      <NumField label="Taxa % a.a." value={rate} onChange={setRate} />
      <NumField label="Meses" value={months} onChange={setMonths} />
      <p className="sm:col-span-3 text-sm">FV: R$ {sipFutureValue(monthly, rate, months).toFixed(2)}</p>
    </div>
  );
}

function SpeedConvertTool() {
  const [kmh, setKmh] = useState(100);
  return (
    <div className="space-y-2">
      <NumField label="km/h" value={kmh} onChange={setKmh} />
      <p className="text-sm">{kmhToMs(kmh).toFixed(2)} m/s, {kmhToMph(kmh).toFixed(2)} mph</p>
    </div>
  );
}

function SplitBillTool() {
  const [total, setTotal] = useState(200);
  const [people, setPeople] = useState(4);
  const [tip, setTip] = useState(10);
  return (
    <MotionSplit total={total} people={people} tip={tip} setTotal={setTotal} setPeople={setPeople} setTip={setTip} per={splitBill(total, people, tip)} />
  );
}

function MotionSplit(props: {
  total: number;
  people: number;
  tip: number;
  setTotal: (n: number) => void;
  setPeople: (n: number) => void;
  setTip: (n: number) => void;
  per: number;
}) {
  return (
    <MotionSip
      monthly={props.total}
      rate={props.tip}
      months={props.people}
      setMonthly={props.setTotal}
      setRate={props.setTip}
      setMonths={props.setPeople}
      fv={props.per}
      labels={["Total R$", "Gorjeta %", "Pessoas"]}
    />
  );
}

function MotionSip({
  monthly,
  rate,
  months,
  setMonthly,
  setRate,
  setMonths,
  fv,
  labels = ["Mensal R$", "Taxa % a.a.", "Meses"],
}: {
  monthly: number;
  rate: number;
  months: number;
  setMonthly: (n: number) => void;
  setRate: (n: number) => void;
  setMonths: (n: number) => void;
  fv: number;
  labels?: [string, string, string];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <NumField label={labels[0]} value={monthly} onChange={setMonthly} />
      <NumField label={labels[1]} value={rate} onChange={setRate} />
      <NumField label={labels[2]} value={months} onChange={setMonths} />
      <p className="sm:col-span-3 text-sm">R$ {fv.toFixed(2)} por pessoa</p>
    </div>
  );
}

function TempConvertTool() {
  const [c, setC] = useState(25);
  return (
    <div className="space-y-2">
      <NumField label="°C" value={c} onChange={setC} />
      <p className="text-sm">{celsiusToF(c).toFixed(2)} °F, {kelvinFromC(c).toFixed(2)} K</p>
    </div>
  );
}

function UnitPriceTool() {
  const [total, setTotal] = useState(20);
  const [qty, setQty] = useState(1.5);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <NumField label="Preço total" value={total} onChange={setTotal} />
      <NumField label="Quantidade" value={qty} onChange={setQty} />
      <p className="sm:col-span-2 text-sm">Preço/unidade: {unitPrice(total, qty).toFixed(4)}</p>
    </div>
  );
}

function UpcTool() {
  const [d, setD] = useState("");
  const out = d ? formatUpcA(d) : "";
  return (
    <MotionUpc d={d} setD={setD} out={out} />
  );
}

function MotionUpc({ d, setD, out }: { d: string; setD: (s: string) => void; out: string }) {
  return (
    <nav className="space-y-2">
      <Label>Dígitos</Label>
      <Input value={d} onChange={(e) => setD(e.target.value)} />
      {out ? <p className="font-mono text-sm">{out}</p> : null}
    </nav>
  );
}

function VatTool() {
  const [amt, setAmt] = useState(100);
  const [pct, setPct] = useState(17);
  return (
    <MotionVat amt={amt} pct={pct} setAmt={setAmt} setPct={setPct} />
  );
}

function MotionVat({
  amt,
  pct,
  setAmt,
  setPct,
}: {
  amt: number;
  pct: number;
  setAmt: (n: number) => void;
  setPct: (n: number) => void;
}) {
  return (
    <div className="space-y-2">
      <NumField label="Valor" value={amt} onChange={setAmt} />
      <NumField label="Imposto %" value={pct} onChange={setPct} />
      <p className="text-sm">Com imposto: {vatAdd(amt, pct).toFixed(2)} — sem: {vatRemove(amt, pct).toFixed(2)}</p>
    </div>
  );
}

function VolumeTool() {
  const [l, setL] = useState(1);
  return (
    <div className="space-y-2">
      <NumField label="Litros" value={l} onChange={setL} />
      <p className="text-sm">{litersToGalUS(l).toFixed(4)} gal (US)</p>
    </div>
  );
}

function WeightTool() {
  const [kg, setKg] = useState(1);
  return (
    <div className="space-y-2">
      <NumField label="kg" value={kg} onChange={setKg} />
      <p className="text-sm">{kgToLb(kg).toFixed(4)} lb</p>
    </div>
  );
}

function WeekNumberTool() {
  const [d, setD] = useState("");
  const n = d ? isoWeekNumber(new Date(d)) : null;
  return (
    <div className="space-y-2">
      <Input type="date" value={d} onChange={(e) => setD(e.target.value)} />
      {n !== null ? <p className="text-sm">Semana ISO: {n}</p> : null}
    </div>
  );
}

function WeightedAvgTool() {
  const [vals, setVals] = useState("10,20,30");
  const [w, setW] = useState("1,2,3");
  const values = vals.split(",").map(Number);
  const weights = w.split(",").map(Number);
  const avg = weightedAverage(values, weights);
  return (
    <MotionWeighted vals={vals} w={w} setVals={setVals} setW={setW} avg={avg} />
  );
}

function MotionWeighted({
  vals,
  w,
  setVals,
  setW,
  avg,
}: {
  vals: string;
  w: string;
  setVals: (s: string) => void;
  setW: (s: string) => void;
  avg: number;
}) {
  return (
    <nav className="space-y-2">
      <Input value={vals} onChange={(e) => setVals(e.target.value)} placeholder="valores" />
      <Input value={w} onChange={(e) => setW(e.target.value)} placeholder="pesos" />
      <p className="text-sm">Média ponderada: {Number.isFinite(avg) ? avg.toFixed(4) : "—"}</p>
    </nav>
  );
}
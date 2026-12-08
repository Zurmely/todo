import { useCallback, useEffect, useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { TextIoTool } from "@/components/tools/desenvolvedor/TextIoTool";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import { convertCase, toSlug, type CaseId } from "@/lib/desenvolvedor/case";
import {
  contrastRatio,
  parseHex,
  rgbToHex,
  rgbToHsl,
  type Rgb,
} from "@/lib/desenvolvedor/color";
import {
  binaryToText,
  codePointsToText,
  decodeBase32,
  decodeBase64,
  decodeHex,
  decodeHtml,
  decodeUrl,
  encodeBase32,
  encodeBase64,
  encodeHex,
  encodeHtml,
  encodeUrl,
  octalToText,
  rot13,
  textToBinary,
  textToCodePoints,
  textToOctal,
} from "@/lib/desenvolvedor/encoding";
import {
  basicFormatCss,
  basicFormatHtml,
  basicFormatSql,
  basicYamlFormat,
  formatXml,
  minifyCss,
  minifyHtml,
  minifySql,
  validateXml,
} from "@/lib/desenvolvedor/format";
import { crc32, digestText, type HashAlgorithm } from "@/lib/desenvolvedor/hash";
import { kindForSlug, type DevToolKind } from "@/lib/desenvolvedor/kinds";
import { buildJwt, parseJwt } from "@/lib/desenvolvedor/jwt";
import {
  COMMON_REGEX_PATTERNS,
  GIT_COMMAND_SNIPPETS,
  HTTP_STATUS_CODES,
} from "@/lib/desenvolvedor/reference-data";
import {
  escapeRegexLiteral,
  extractMatches,
  splitByRegex,
  testRegex,
  type RegexFlagKey,
} from "@/lib/desenvolvedor/regex";
import { dateToUnix, unixToDate } from "@/lib/desenvolvedor/timestamp";
import { buildUtmUrl, cleanUrl, parseUrl } from "@/lib/desenvolvedor/url";

export function DevTool({ slug }: { slug: string }) {
  const kind = kindForSlug(slug);
  switch (kind) {
    case "regex-tester":
      return <RegexTester />;
    case "color-tools":
      return <ColorTools />;
    case "contrast-checker":
      return <ContrastChecker />;
    case "diff-checker":
      return <DiffChecker />;
    case "hash-generator":
      return <HashTool />;
    case "jwt-decoder":
      return <JwtDecoder />;
    case "jwt-generator":
      return <JwtGenerator />;
    case "timestamp-converter":
      return <TimestampTool />;
    case "url-cleaner":
      return <UrlCleaner />;
    case "uuid-generator":
      return <UuidGenerator />;
    case "gerador-meta-tags":
      return <MetaTagsGenerator />;
    case "reference-table":
      return <ReferenceTable slug={slug} />;
    case "file-hash":
      return <FileHashNote />;
    default:
      return <KindTextTool kind={kind} slug={slug} />;
  }
}

function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [text, setText] = useState("");
  const [replace, setReplace] = useState("");
  const [flags, setFlags] = useState<Partial<Record<RegexFlagKey, boolean>>>({ g: true });

  const result = useMemo(
    () => testRegex(pattern, text, flags, replace ? replace : undefined),
    [pattern, text, flags, replace],
  );

  return (
    <div className="space-y-6">
      <RegexFlagBar flags={flags} onChange={setFlags} />
      <div className="grid gap-6 lg:grid-cols-2">
        <RegexInputs
          pattern={pattern}
          setPattern={setPattern}
          text={text}
          setText={setText}
          replace={replace}
          setReplace={setReplace}
        />
        <ResultPanel title="Resultado">
          {!result.ok ? (
            <p className="text-destructive text-sm" role="alert">
              {result.message}
            </p>
          ) : !pattern.trim() ? (
            <p className="text-muted-foreground text-sm">Informe um padrão regex.</p>
          ) : (
            <div className="space-y-3 text-sm">
              <p>
                <span className="font-medium">Correspondências:</span> {result.matches.length}
              </p>
              {result.matches.length > 0 ? (
                <ul className="list-disc space-y-1 pl-5 font-mono">
                  {result.matches.map((m, i) => (
                    <li key={i}>{m[0]}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">Nenhuma correspondência.</p>
              )}
              {result.replaced !== undefined ? (
                <div>
                  <p className="mb-1 font-medium">Substituição:</p>
                  <pre className="bg-muted overflow-auto rounded-md p-2 font-mono whitespace-pre-wrap">
                    {result.replaced}
                  </pre>
                  <CopyButton text={result.replaced} />
                </div>
              ) : null}
            </div>
          )}
        </ResultPanel>
      </div>
    </div>
  );
}

function RegexFlagBar({
  flags,
  onChange,
}: {
  flags: Partial<Record<RegexFlagKey, boolean>>;
  onChange: (f: Partial<Record<RegexFlagKey, boolean>>) => void;
}) {
  const items: { key: RegexFlagKey; label: string }[] = [
    { key: "g", label: "global (g)" },
    { key: "i", label: "ignorar caso (i)" },
    { key: "m", label: "multilinha (m)" },
  ];
  return (
    <fieldset className="flex flex-wrap gap-4 border-0 p-0">
      {items.map(({ key, label }) => (
        <label key={key} className="flex items-center gap-2 text-sm">
          <Checkbox
            checked={!!flags[key]}
            onCheckedChange={(v) => onChange({ ...flags, [key]: v === true })}
          />
          {label}
        </label>
      ))}
    </fieldset>
  );
}

function RegexInputs(props: {
  pattern: string;
  setPattern: (v: string) => void;
  text: string;
  setText: (v: string) => void;
  replace: string;
  setReplace: (v: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="rx-pattern">Padrão regex</Label>
        <Input
          id="rx-pattern"
          value={props.pattern}
          onChange={(e) => props.setPattern(e.target.value)}
          className="font-mono"
          placeholder="Ex.: \\d+"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="rx-text">Texto de teste</Label>
        <Textarea
          id="rx-text"
          rows={8}
          className="font-mono text-sm"
          value={props.text}
          onChange={(e) => props.setText(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="rx-replace">Substituir por (opcional)</Label>
        <Input
          id="rx-replace"
          value={props.replace}
          onChange={(e) => props.setReplace(e.target.value)}
          className="font-mono"
        />
      </div>
    </div>
  );
}

function ColorTools() {
  const [hex, setHex] = useState("#3b82f6");
  const parsed = parseHex(hex);
  const rgb: Rgb | null = parsed.ok ? parsed.rgb : null;
  const hsl = rgb ? rgbToHsl(rgb) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="Cor" htmlFor="color-hex" className="space-y-2">
          <div className="flex gap-3">
            <Input
              id="color-hex"
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              className="font-mono"
            />
            <input
              type="color"
              aria-label="Seletor visual"
              value={rgb ? rgbToHex(rgb) : "#000000"}
              onChange={(e) => setHex(e.target.value)}
              className="h-10 w-14 cursor-pointer rounded-md border"
            />
          </div>
        </Field>
        {!parsed.ok ? <p className="text-destructive text-sm">{parsed.message}</p> : null}
      </div>
      <ResultPanel title="Conversões">
        {rgb && hsl ? (
          <dl className="grid gap-2 font-mono text-sm">
            <MetricRow label="HEX" value={rgbToHex(rgb)} />
            <MetricRow label="RGB" value={`${rgb.r}, ${rgb.g}, ${rgb.b}`} />
            <MetricRow label="HSL" value={`${hsl.h}°, ${hsl.s}%, ${hsl.l}%`} />
            <div
              className="mt-2 h-24 rounded-md border"
              style={{ backgroundColor: rgbToHex(rgb) }}
            />
          </dl>
        ) : (
          <p className="text-muted-foreground text-sm">Informe um hexadecimal válido.</p>
        )}
      </ResultPanel>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="flex items-center gap-2">
        <span>{value}</span>
        <CopyButton text={value} label="Copiar" />
      </dd>
    </div>
  );
}

function ContrastChecker() {
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const f = parseHex(fg);
  const b = parseHex(bg);
  const ratio =
    f.ok && b.ok ? contrastRatio(f.rgb, b.rgb) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="Primeiro plano" htmlFor="fg">
          <Input id="fg" value={fg} onChange={(e) => setFg(e.target.value)} className="font-mono" />
        </Field>
        <Field label="Fundo" htmlFor="bg">
          <Input id="bg" value={bg} onChange={(e) => setBg(e.target.value)} className="font-mono" />
        </Field>
      </div>
      <ResultPanel title="Contraste WCAG">
        {ratio === null ? (
          <p className="text-destructive text-sm">Cores hex inválidas.</p>
        ) : (
          <div className="space-y-3">
            <p className="text-2xl font-semibold">{ratio.toFixed(2)}:1</p>
            <p className="text-sm">
              Texto normal (AA): {ratio >= 4.5 ? "Passa" : "Não passa"}
            </p>
            <p className="text-sm">
              Texto grande (AA): {ratio >= 3 ? "Passa" : "Não passa"}
            </p>
            <Card>
              <CardContent
                className="p-6 text-lg font-medium"
                style={{
                  color: f.ok ? rgbToHex(f.rgb) : fg,
                  backgroundColor: b.ok ? rgbToHex(b.rgb) : bg,
                }}
              >
                Aa — amostra de texto
              </CardContent>
            </Card>
          </div>
        )}
      </ResultPanel>
    </div>
  );
}

function DiffChecker() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const lines = useMemo(() => {
    const a = left.split("\n");
    const b = right.split("\n");
    const max = Math.max(a.length, b.length);
    const out: { n: number; a: string; b: string; diff: boolean }[] = [];
    for (let i = 0; i < max; i++) {
      const la = a[i] ?? "";
      const lb = b[i] ?? "";
      out.push({ n: i + 1, a: la, b: lb, diff: la !== lb });
    }
    return out;
  }, [left, right]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Field label="Texto A" htmlFor="diff-a" className="space-y-2">
        <Textarea id="diff-a" rows={12} className="font-mono text-sm" value={left} onChange={(e) => setLeft(e.target.value)} />
      </Field>
      <Field label="Texto B" htmlFor="diff-b" className="space-y-2">
        <Textarea id="diff-b" rows={12} className="font-mono text-sm" value={right} onChange={(e) => setRight(e.target.value)} />
      </Field>
      <div className="lg:col-span-2">
        <ResultPanel title="Linhas diferentes">
          <div className="max-h-96 overflow-auto font-mono text-xs">
            <table className="w-full">
              <tbody>
                {lines.map((row) => (
                  <tr key={row.n} className={row.diff ? "bg-destructive/10" : ""}>
                    <td className="text-muted-foreground w-10 pr-2 text-right">{row.n}</td>
                    <td className="w-1/2 pr-2">{row.a}</td>
                    <td>{row.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ResultPanel>
      </div>
    </div>
  );
}

function HashTool() {
  const [text, setText] = useState("");
  const [algo, setAlgo] = useState<HashAlgorithm>("SHA-256");
  const [hash, setHash] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setError("");
    digestText(text, algo)
      .then((h) => {
        if (!cancelled) setHash(h);
      })
      .catch(() => {
        if (!cancelled) setError("Não foi possível calcular o hash.");
      });
    return () => {
      cancelled = true;
    };
  }, [text, algo]);

  return (
    <div className="space-y-4">
      <Select value={algo} onValueChange={(v) => setAlgo(v as HashAlgorithm)}>
        <SelectTrigger className="w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {(["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const).map((a) => (
            <SelectItem key={a} value={a}>
              {a}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <TextIoTool
        inputLabel="Texto"
        outputLabel="Hash"
        input={text}
        onInput={setText}
        compute={() => ({ output: hash, error: error || undefined })}
      />
    </div>
  );
}

function JwtDecoder() {
  const [token, setToken] = useState("");
  const parsed = useMemo(() => parseJwt(token), [token]);
  return (
    <div className="space-y-4">
      <Field label="Token JWT" htmlFor="jwt" className="space-y-2">
        <Textarea id="jwt" rows={4} className="font-mono text-sm" value={token} onChange={(e) => setToken(e.target.value)} />
      </Field>
      <ResultPanel title="Payload decodificado">
        {!token.trim() ? (
          <p className="text-muted-foreground text-sm">Cole um JWT.</p>
        ) : !parsed.ok ? (
          <p className="text-destructive text-sm">{parsed.message}</p>
        ) : (
          <pre className="bg-muted overflow-auto rounded-md p-3 font-mono text-xs whitespace-pre-wrap">
            {JSON.stringify({ header: parsed.headerJson, payload: parsed.payloadJson }, null, 2)}
          </pre>
        )}
      </ResultPanel>
    </div>
  );
}

function JwtGenerator() {
  const [header, setHeader] = useState('{"alg":"HS256","typ":"JWT"}');
  const [payload, setPayload] = useState('{"sub":"123","name":"Teste"}');
  const token = useMemo(() => {
    try {
      return buildJwt(JSON.parse(header), JSON.parse(payload));
    } catch {
      return "";
    }
  }, [header, payload]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Field label="Header (JSON)" htmlFor="jh" className="space-y-2">
        <Textarea id="jh" rows={5} className="font-mono text-sm" value={header} onChange={(e) => setHeader(e.target.value)} />
      </Field>
      <Field label="Payload (JSON)" htmlFor="jp" className="space-y-2">
        <Textarea id="jp" rows={5} className="font-mono text-sm" value={payload} onChange={(e) => setPayload(e.target.value)} />
      </Field>
      <div className="lg:col-span-2">
        <ResultPanel title="JWT (sem assinatura)">
          {token ? <pre className="font-mono text-xs break-all">{token}</pre> : <p className="text-destructive text-sm">JSON inválido no header ou payload.</p>}
          {token ? <CopyButton text={token} /> : null}
        </ResultPanel>
      </div>
    </div>
  );
}

function TimestampTool() {
  const [unix, setUnix] = useState(String(Math.floor(Date.now() / 1000)));
  const [iso, setIso] = useState(new Date().toISOString().slice(0, 19));
  const fromUnix = unixToDate(unix, "auto");
  const fromIso = dateToUnix(iso, "s");

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="Unix timestamp" htmlFor="ts-u" className="space-y-2">
          <Input id="ts-u" value={unix} onChange={(e) => setUnix(e.target.value)} className="font-mono" />
        </Field>
        <ResultPanel title="Data (America/São_Paulo)">
          {!fromUnix.ok ? (
            <p className="text-destructive text-sm">{fromUnix.message}</p>
          ) : (
            <p className="font-mono text-sm">{fromUnix.local}</p>
          )}
        </ResultPanel>
      </div>
      <div className="space-y-4">
        <Field label="Data ISO local" htmlFor="ts-i" className="space-y-2">
          <Input id="ts-i" value={iso} onChange={(e) => setIso(e.target.value)} className="font-mono" />
        </Field>
        <ResultPanel title="Unix (segundos)">
          {!fromIso.ok ? (
            <p className="text-destructive text-sm">{fromIso.message}</p>
          ) : (
            <p className="font-mono text-sm">{fromIso.value}</p>
          )}
        </ResultPanel>
      </div>
    </div>
  );
}

function UrlCleaner() {
  const [url, setUrl] = useState("");
  const result = useMemo(() => cleanUrl(url), [url]);
  return (
    <TextIoTool
      inputLabel="URL com parâmetros de rastreamento"
      outputLabel="URL limpa"
      input={url}
      onInput={setUrl}
      compute={(text) => {
        const r = cleanUrl(text);
        if (!r.ok) return { output: "", error: r.message };
        return { output: r.value };
      }}
    />
  );
}

function UuidGenerator() {
  const [value, setValue] = useState("");
  const gen = () => setValue(crypto.randomUUID());
  useEffect(() => {
    gen();
  }, []);
  return (
    <ResultPanel title="UUID v4">
      <p className="font-mono text-lg">{value}</p>
      <div className="flex gap-2">
        <Button type="button" onClick={gen}>
          Gerar novo
        </Button>
        <CopyButton text={value} />
      </div>
    </ResultPanel>
  );
}

function MetaTagsGenerator() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [url, setUrl] = useState("");
  const tags = useMemo(() => {
    const lines = [
      title ? `<meta property="og:title" content="${title.replace(/"/g, "&quot;")}" />` : "",
      desc ? `<meta property="og:description" content="${desc.replace(/"/g, "&quot;")}" />` : "",
      url ? `<meta property="og:url" content="${url.replace(/"/g, "&quot;")}" />` : "",
      '<meta property="og:type" content="website" />',
      desc ? `<meta name="description" content="${desc.replace(/"/g, "&quot;")}" />` : "",
    ].filter(Boolean);
    return lines.join("\n");
  }, [title, desc, url]);

  return (
    <div className="space-y-4">
      <Field label="Título" htmlFor="mt">
        <Input id="mt" value={title} onChange={(e) => setTitle(e.target.value)} />
      </Field>
      <Field label="Descrição" htmlFor="md">
        <Textarea id="md" rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} />
      </Field>
      <Field label="URL canônica" htmlFor="mu">
        <Input id="mu" value={url} onChange={(e) => setUrl(e.target.value)} />
      </Field>
      <ResultPanel title="HTML">
        <pre className="bg-muted overflow-auto rounded-md p-3 font-mono text-xs whitespace-pre-wrap">{tags || "Preencha os campos acima."}</pre>
        {tags ? <CopyButton text={tags} /> : null}
      </ResultPanel>
    </div>
  );
}

function ReferenceTable({ slug }: { slug: string }) {
  const rows =
    slug === "http-status-codes"
      ? HTTP_STATUS_CODES.map((r) => ({ a: r.code, b: r.title }))
      : slug === "regex-library"
        ? COMMON_REGEX_PATTERNS.map((r) => ({ a: r.name, b: r.pattern }))
        : slug === "git-commands"
          ? GIT_COMMAND_SNIPPETS.map((r) => ({ a: r.cmd, b: r.desc }))
          : Array.from({ length: 32 }, (_, i) => ({
              a: String(i + 32),
              b: String.fromCharCode(i + 32),
            }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Referência</CardTitle>
      </CardHeader>
      <CardContent className="max-h-[32rem] overflow-auto">
        <table className="w-full text-sm">
          <tbody>
            {rows.map((row) => (
              <tr key={row.a} className="border-b">
                <td className="py-1 pr-4 font-mono">{row.a}</td>
                <td className="py-1 font-mono">{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

function FileHashNote() {
  return (
    <p className="text-muted-foreground text-sm">
      Arraste um arquivo na zona abaixo para calcular checksums no dispositivo (SHA-256).
    </p>
  );
}

function KindTextTool({ kind, slug }: { kind: DevToolKind; slug: string }) {
  const [input, setInput] = useState("");
  const compute = useCallback(
    (text: string) => computeKind(kind, slug, text),
    [kind, slug],
  );
  return (
    <TextIoTool
      inputLabel="Entrada"
      outputLabel="Saída"
      input={input}
      onInput={setInput}
      compute={compute}
    />
  );
}

function computeKind(kind: DevToolKind, slug: string, text: string): { output: string; error?: string } {
  if (!text.trim() && !["uuid-generator", "browser-info", "user-agent"].includes(kind)) {
    return { output: "" };
  }

  const caseMap: Partial<Record<DevToolKind, CaseId>> = {
    "case-lower": "lower",
    "case-upper": "upper",
    "case-camel": "camel",
    "case-pascal": "pascal",
    "case-kebab": "kebab",
    "case-snake": "snake",
    "case-constant": "constant",
    "case-dot": "dot",
    "case-path": "path",
    "case-title": "title",
    "case-sentence": "sentence",
  };
  if (caseMap[kind]) {
    return { output: convertCase(text, caseMap[kind]!) };
  }

  switch (kind) {
    case "encode-base64":
      return { output: encodeBase64(text) };
    case "decode-base64": {
      const r = decodeBase64(text);
      return r.ok ? { output: r.value } : { output: "", error: r.message };
    }
    case "encode-decode-base64": {
      const r = decodeBase64(text);
      if (r.ok && r.value !== text) return { output: r.value };
      return { output: encodeBase64(text) };
    }
    case "encode-url":
      return { output: encodeUrl(text) };
    case "decode-url": {
      const r = decodeUrl(text);
      return r.ok ? { output: r.value } : { output: "", error: r.message };
    }
    case "encode-decode-url": {
      const r = decodeUrl(text);
      if (r.ok) return { output: r.value };
      return { output: encodeUrl(text) };
    }
    case "encode-hex":
      return { output: encodeHex(text) };
    case "decode-hex": {
      const r = decodeHex(text);
      return r.ok ? { output: r.value } : { output: "", error: r.message };
    }
    case "encode-html":
      return { output: encodeHtml(text) };
    case "decode-html":
      return { output: decodeHtml(text) };
    case "base32-codec": {
      const d = decodeBase32(text);
      if (d.ok && d.value) return { output: d.value };
      return { output: encodeBase32(text) };
    }
    case "rot13":
      return { output: rot13(text) };
    case "binary-codec": {
      const d = binaryToText(text);
      return d.ok ? { output: d.value } : { output: textToBinary(text), error: d.ok ? undefined : d.message };
    }
    case "octal-codec": {
      const d = octalToText(text);
      return d.ok ? { output: d.value } : { output: textToOctal(text) };
    }
    case "ascii-codec":
      return { output: [...text].map((c) => c.charCodeAt(0)).join(" ") };
    case "code-point-codec": {
      const d = codePointsToText(text);
      return d.ok ? { output: d.value } : { output: textToCodePoints(text), error: d.ok ? undefined : d.message };
    }
    case "regex-escape":
      return { output: escapeRegexLiteral(text) };
    case "regex-split": {
      const [pat, ...rest] = text.split("\n");
      const r = splitByRegex(pat ?? "", rest.join("\n"), { g: true });
      return r.ok ? { output: r.parts.join("\n") } : { output: "", error: r.message };
    }
    case "regex-extract": {
      const [pat, ...rest] = text.split("\n");
      const r = extractMatches(pat ?? "", rest.join("\n"), {});
      return r.ok ? { output: r.lines.join("\n") } : { output: "", error: r.message };
    }
    case "format-css":
      return { output: basicFormatCss(text) };
    case "minify-css":
      return { output: minifyCss(text) };
    case "format-html":
      return { output: basicFormatHtml(text) };
    case "minify-html":
      return { output: minifyHtml(text) };
    case "format-xml": {
      const r = formatXml(text);
      return r.ok ? { output: r.value } : { output: "", error: r.message };
    }
    case "validate-xml": {
      const r = validateXml(text);
      return r.ok ? { output: "XML válido." } : { output: "", error: r.message };
    }
    case "format-sql":
      return { output: basicFormatSql(text) };
    case "minify-sql":
      return { output: minifySql(text) };
    case "format-yaml":
      return { output: basicYamlFormat(text) };
    case "crc32":
      return { output: crc32(text) };
    case "slug-generator":
      return { output: toSlug(text) };
    case "random-string": {
      const len = Math.min(256, Math.max(8, Number(text.match(/^\d+/)?.[0] ?? 16)));
      const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      let out = "";
      const arr = new Uint8Array(len);
      crypto.getRandomValues(arr);
      for (let i = 0; i < len; i++) out += chars[arr[i]! % chars.length];
      return { output: out };
    }
    case "secret-key": {
      const arr = new Uint8Array(32);
      crypto.getRandomValues(arr);
      return { output: [...arr].map((b) => b.toString(16).padStart(2, "0")).join("") };
    }
    case "nanoid": {
      const alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-";
      const arr = new Uint8Array(21);
      crypto.getRandomValues(arr);
      return { output: [...arr].map((b) => alphabet[b! % alphabet.length]).join("") };
    }
    case "mock-json":
      return {
        output: JSON.stringify(
          { id: crypto.randomUUID(), nome: "Exemplo", ativo: true, valor: 42.5 },
          null,
          2,
        ),
      };
    case "url-parser": {
      const r = parseUrl(text);
      if (!r.ok) return { output: "", error: r.message };
      return { output: Object.entries(r.parts).map(([k, v]) => `${k}: ${v}`).join("\n") };
    }
    case "utm-cleaner": {
      const r = cleanUrl(text);
      return r.ok ? { output: r.value } : { output: "", error: r.message };
    }
    case "utm-builder": {
      const [base, ...lines] = text.split("\n");
      const params: Record<string, string> = {};
      for (const line of lines) {
        const [k, v] = line.split("=");
        if (k && v) params[k.trim()] = v.trim();
      }
      const r = buildUtmUrl(base ?? "", params);
      return r.ok ? { output: r.value } : { output: "", error: r.message };
    }
    case "browser-info":
      return {
        output: typeof navigator !== "undefined"
          ? `userAgent: ${navigator.userAgent}\nidioma: ${navigator.language}\nplataforma: ${navigator.platform}`
          : "",
      };
    case "user-agent":
      return { output: typeof navigator !== "undefined" ? navigator.userAgent : "" };
    case "whitespace":
      return {
        output: [...text]
          .map((c) =>
            c === " "
              ? "·"
              : c === "\t"
                ? "→"
                : c === "\n"
                  ? "↵\n"
                  : c,
          )
          .join(""),
      };
    case "chmod": {
      const n = parseInt(text.trim(), 8);
      if (Number.isNaN(n)) return { output: "", error: "Modo octal inválido (ex.: 755)." };
      const map = ["---", "--x", "-w-", "-wx", "r--", "r-x", "rw-", "rwx"];
      const s = String(n).padStart(3, "0").slice(-3);
      const sym = [...s].map((d) => map[parseInt(d, 10)] ?? "").join("");
      return { output: `${sym} (${s})` };
    }
    default:
      return {
        output: text,
        error: slug.startsWith("ssh") || slug.startsWith("rsa")
          ? "Geração de chaves: use Web Crypto no navegador (implementação básica em evolução)."
          : undefined,
      };
  }
}
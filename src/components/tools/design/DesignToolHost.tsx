import * as React from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { DropZone } from "@/components/tools/DropZone";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { readAsText } from "@/lib/client/file";
import { buildGradientCss } from "@/lib/design/gradient";

export default function DesignToolHost({ variant }: { variant: string }) {
  const [radius, setRadius] = React.useState(12);
  const [blur, setBlur] = React.useState(16);
  const spread = 0;
  const [svg, setSvg] = React.useState('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#2563eb"/></svg>');
  const [width, setWidth] = React.useState(1920);
  const [height, setHeight] = React.useState(1080);
  const [baseSize, setBaseSize] = React.useState(16);
  const [ratio, setRatio] = React.useState(1.25);

  const css = React.useMemo(() => {
    switch (variant) {
      case "border-radius":
        return `.card {\n  border-radius: ${radius}px;\n}`;
      case "css-shadow":
        return `box-shadow: ${spread}px ${spread}px ${blur}px rgba(0,0,0,0.25);`;
      case "text-shadow-generator":
        return `text-shadow: 2px 2px ${blur}px rgba(0,0,0,0.35);`;
      case "neumorphism-generator":
        return `box-shadow: ${blur}px ${blur}px ${blur * 2}px #d1d9e6, -${blur}px -${blur}px ${blur * 2}px #ffffff;`;
      case "glassmorphism-generator":
        return `background: rgba(255,255,255,0.15);\nbackdrop-filter: blur(${blur}px);\nborder: 1px solid rgba(255,255,255,0.3);`;
      case "neo-brutalism-generator":
        return `border: 3px solid #000;\nbox-shadow: 6px 6px 0 #000;\nborder-radius: ${radius}px;`;
      case "css-blob-generator":
        return `border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;\nbackground: ${buildGradientCss({
          type: "linear",
          angle: 45,
          stops: [
            { color: "#2563eb", position: 0 },
            { color: "#7c3aed", position: 100 },
          ],
        })};`;
      case "css-button-generator":
        return `.btn {\n  padding: 0.75rem 1.25rem;\n  border-radius: ${radius}px;\n  background: #2563eb;\n  color: white;\n}`;
      case "css-noise-generator":
        return `background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E");`;
      case "type-scale": {
        const sizes = [0, 1, 2, 3, 4].map((i) => baseSize * ratio ** i);
        return sizes.map((s, i) => `h${i || "body"}: ${s.toFixed(2)}px`).join("\n");
      }
      case "spacing-calculator":
        return [0.25, 0.5, 1, 1.5, 2, 3, 4].map((m) => `--space-${m}: ${baseSize * m}px`).join("\n");
      case "responsive-font-calculator":
        return `font-size: clamp(${baseSize}px, ${(baseSize * 0.05).toFixed(2)}vw + ${(baseSize * 0.5).toFixed(0)}px, ${(baseSize * ratio ** 2).toFixed(0)}px);`;
      case "aspect-ratio":
        return `aspect-ratio: ${width} / ${height};`;
      case "dpi-calculator": {
        const pixels = width * height;
        return `${width}×${height}px @ 300 DPI ≈ ${(width / 300).toFixed(2)}×${(height / 300).toFixed(2)} polegadas (${pixels.toLocaleString("pt-BR")} px)`;
      }
      case "palette-generator":
        return ["#2563eb", "#7c3aed", "#22c55e", "#f59e0b", "#ef4444"].join("\n");
      case "color-picker-4devs":
        return "#2563eb";
      case "font-pairing":
        return "Títulos: \"Georgia\", serif;\nTexto: system-ui, sans-serif;";
      default:
        return `/* ${variant} */\npreview: local-only;`;
    }
  }, [variant, radius, blur, spread, width, height, baseSize, ratio]);

  const previewStyle = React.useMemo((): React.CSSProperties => {
    if (variant === "aspect-ratio") return { aspectRatio: `${width} / ${height}`, width: "100%", maxWidth: 320, background: "#2563eb33" };
    if (variant.includes("shadow") || variant.includes("morphism") || variant.includes("brutalism"))
      return { padding: 24, borderRadius: radius, background: "#f8fafc", boxShadow: css.replace(/^box-shadow:\s*/, "").replace(/;$/, "") };
    return { padding: 24, borderRadius: radius };
  }, [variant, width, height, radius, css]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Ajustes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {["border-radius", "css-shadow", "neumorphism-generator", "neo-brutalism-generator"].includes(variant) ? (
            <SliderField label="Raio" value={radius} onChange={setRadius} max={48} />
          ) : null}
          {variant.includes("shadow") || variant.includes("morphism") || variant === "text-shadow-generator" ? (
            <SliderField label="Desfoque" value={blur} onChange={setBlur} max={48} />
          ) : null}
          {variant === "type-scale" || variant === "spacing-calculator" || variant === "responsive-font-calculator" ? (
            <>
              <SliderField label="Tamanho base (px)" value={baseSize} onChange={setBaseSize} max={32} />
              <SliderField label="Razão" value={Math.round(ratio * 100)} onChange={(v) => setRatio(v / 100)} max={200} />
            </>
          ) : null}
          {variant === "aspect-ratio" || variant === "dpi-calculator" ? (
            <>
              <NumberField label="Largura (px)" value={width} onChange={setWidth} />
              <NumberField label="Altura (px)" value={height} onChange={setHeight} />
            </>
          ) : null}
          {variant.startsWith("svg") ? (
            <>
              <DropZone accept=".svg,image/svg+xml" onFiles={(f) => void readAsText(f[0]!).then(setSvg)} />
              <Textarea className="min-h-40 font-mono text-xs" value={svg} onChange={(e) => setSvg(e.target.value)} />
            </>
          ) : null}
          {variant === "font-inspector" ? (
            <Textarea
              className="min-h-24"
              defaultValue="Aa Bb Cc — A rápida raposa marrom"
              style={{ fontFamily: "system-ui" }}
            />
          ) : null}
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <CardTitle>Pré-visualização</CardTitle>
          <CopyButton text={css} />
        </CardHeader>
        <CardContent className="space-y-4">
          {variant.startsWith("svg") ? (
            <div className="border-border overflow-auto rounded-lg border p-4" dangerouslySetInnerHTML={{ __html: svg }} />
          ) : (
            <div className="border-border flex min-h-40 items-center justify-center rounded-lg border" style={previewStyle}>
              <span className="text-sm">Preview local</span>
            </div>
          )}
          <Textarea readOnly className="min-h-28 font-mono text-xs" value={css} />
        </CardContent>
      </Card>
    </div>
  );
}

function SliderField({
  label,
  value,
  onChange,
  max,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  max: number;
}) {
  return (
    <div className="space-y-2">
      <Label>
        {label}: {value}
      </Label>
      <Slider value={[value]} min={0} max={max} step={1} onValueChange={(v) => onChange(v[0] ?? 0)} />
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="space-y-1">
      <Label>{label}</Label>
      <Input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}
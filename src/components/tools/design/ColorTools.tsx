import * as React from "react";
import { toast } from "sonner";

import { CopyButton } from "@/components/tools/CopyButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  type ColorFormats,
  ColorParseError,
  colorFromHex,
} from "@/lib/design/color";

export default function ColorTools() {
  const [hex, setHex] = React.useState("#2563eb");
  const [formats, setFormats] = React.useState<ColorFormats>(() => colorFromHex("#2563eb"));
  const [error, setError] = React.useState<string | null>(null);

  const onHex = (value: string) => {
    setHex(value);
    try {
      setFormats(colorFromHex(value));
      setError(null);
    } catch (e) {
      setError(e instanceof ColorParseError ? e.message : "Cor inválida.");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Seletor e conversão</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-end gap-3">
            <div
              className="border-border size-16 shrink-0 rounded-lg border shadow-sm"
              style={{ background: formats.hex }}
              aria-hidden
            />
            <div className="space-y-1">
              <Label htmlFor="picker">Amostra</Label>
              <Input
                id="picker"
                type="color"
                value={formats.hex}
                className="h-10 w-20 cursor-pointer p-1"
                onChange={(e) => onHex(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="hex">HEX</Label>
            <Input id="hex" value={hex} onChange={(e) => onHex(e.target.value)} spellCheck={false} />
          </div>
          {error ? <p className="text-destructive text-sm">{error}</p> : null}
          <ReadonlyField label="RGB" value={formats.rgb} />
          <ReadonlyField label="HSL" value={formats.hsl} />
          <ReadonlyField label="HSV" value={formats.hsv} />
          <ReadonlyField label="OKLCH" value={formats.oklch} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Copiar</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <CopyButton text={formats.hex} label="HEX" />
          <CopyButton text={formats.rgb} label="RGB" />
          <CopyButton text={formats.hsl} label="HSL" />
          <CopyButton text={formats.hsv} label="HSV" />
          <CopyButton text={formats.oklch} label="OKLCH" />
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              void navigator.clipboard.writeText(
                `:root {\n  --brand: ${formats.hex};\n  --brand-rgb: ${formats.rgb};\n}`,
              );
              toast.success("CSS copiado.");
            }}
          >
            CSS
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function ReadonlyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <Label>{label}</Label>
      <Input readOnly value={value} />
    </div>
  );
}
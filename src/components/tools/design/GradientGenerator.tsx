import * as React from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { buildGradientCss, type GradientType } from "@/lib/design/gradient";

const defaultStops = [
  { color: "#2563eb", position: 0 },
  { color: "#7c3aed", position: 100 },
];

export default function GradientGenerator() {
  const [type, setType] = React.useState<GradientType>("linear");
  const [angle, setAngle] = React.useState(90);
  const [stops, setStops] = React.useState(defaultStops);

  const css = buildGradientCss({ type, angle, stops });

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Configuração</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Tipo</Label>
            <Select value={type} onValueChange={(v) => setType(v as GradientType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="linear">Linear</SelectItem>
                <SelectItem value="radial">Radial</SelectItem>
                <SelectItem value="conic">Cônico</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Ângulo ({angle}°)</Label>
            <Slider value={[angle]} min={0} max={360} step={1} onValueChange={(v) => setAngle(v[0] ?? 0)} />
          </div>
          {stops.map((stop, index) => (
            <div key={index} className="grid grid-cols-[1fr_1fr_auto] items-end gap-2">
              <div className="space-y-1">
                <Label>Cor {index + 1}</Label>
                <Input
                  type="color"
                  value={stop.color}
                  onChange={(e) => {
                    const next = [...stops];
                    next[index] = { ...stop, color: e.target.value };
                    setStops(next);
                  }}
                />
              </div>
              <div className="space-y-1">
                <Label>Posição %</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={stop.position}
                  onChange={(e) => {
                    const next = [...stops];
                    next[index] = { ...stop, position: Number(e.target.value) };
                    setStops(next);
                  }}
                />
              </div>
              {stops.length > 2 ? (
                <Button type="button" variant="outline" size="sm" onClick={() => setStops(stops.filter((_, i) => i !== index))}>
                  Remover
                </Button>
              ) : null}
            </div>
          ))}
          <Button type="button" variant="secondary" onClick={() => setStops([...stops, { color: "#22c55e", position: 50 }])}>
            Adicionar cor
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Pré-visualização</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-border h-48 w-full rounded-xl border" style={{ background: css }} />
          <Input readOnly value={css} className="font-mono text-xs" />
          <CopyButton text={`background: ${css};`} label="Copiar CSS" />
        </CardContent>
      </Card>
    </div>
  );
}
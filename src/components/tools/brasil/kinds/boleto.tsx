import { useState } from "react";

import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { parseBoleto, type BoletoResult } from "@/lib/brasil";

import { BrasilShell } from "./shared";

export default function BoletoTool() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<BoletoResult | null>(null);

  return (
    <BrasilShell>
      <div className="rounded-lg border p-4">
        <Label htmlFor="boleto">Linha digitável ou código de barras</Label>
        <Textarea
          id="boleto"
          className="mt-2 font-mono"
          rows={3}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button type="button" className="mt-3" onClick={() => setResult(parseBoleto(input))}>
          Converter / validar
        </Button>
      </div>
      {result ? (
        result.ok ? (
          <ResultPanel title="Boleto">
            <p>Tipo: {result.kind}</p>
            <p className="font-mono text-sm">{result.linhaMascarada}</p>
            <p className="font-mono text-xs break-all">Barras: {result.codigoBarras}</p>
          </ResultPanel>
        ) : (
          <p className="text-destructive">{result.error}</p>
        )
      ) : null}
    </BrasilShell>
  );
}
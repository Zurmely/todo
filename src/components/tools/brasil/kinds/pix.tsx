import { useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildPixQr, parsePixPayload, type PixBuildResult } from "@/lib/brasil";

import { BrasilShell } from "./shared";

export default function PixTool() {
  const [chave, setChave] = useState("");
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [valor, setValor] = useState("");
  const [result, setResult] = useState<PixBuildResult | null>(null);

  const payload = result && result.ok ? result.payload : "";
  const qrSvg =
    result && result.ok && "svg" in result && result.svg ? result.svg : undefined;

  return (
    <BrasilShell>
      <div className="grid gap-4 rounded-lg border p-4 md:grid-cols-2">
        <div className="space-y-3">
          <div>
            <Label>Chave PIX</Label>
            <Input className="mt-2" value={chave} onChange={(e) => setChave(e.target.value)} />
          </div>
          <div>
            <Label>Nome do recebedor</Label>
            <Input className="mt-2" value={nome} onChange={(e) => setNome(e.target.value)} />
          </div>
          <div>
            <Label>Cidade</Label>
            <Input className="mt-2" value={cidade} onChange={(e) => setCidade(e.target.value)} />
          </div>
          <div>
            <Label>Valor (opcional)</Label>
            <Input className="mt-2" value={valor} onChange={(e) => setValor(e.target.value)} />
          </div>
          <Button
            type="button"
            onClick={() =>
              setResult(
                buildPixQr({
                  chave,
                  nome,
                  cidade,
                  valor: valor ? Number(valor.replace(",", ".")) : undefined,
                }),
              )
            }
          >
            Gerar payload PIX
          </Button>
        </div>
        <div className="space-y-3">
          <Label>Cole um payload para analisar</Label>
          <Textarea id="parse-pix" rows={4} placeholder="000201..." />
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              const el = document.getElementById("parse-pix") as HTMLTextAreaElement | null;
              const parsed = el ? parsePixPayload(el.value) : null;
              if (parsed?.ok) {
                setResult({
                  ok: true,
                  payload: parsed.parsed.payload,
                  chaveTipo: "evp",
                  chaveMascarada: parsed.parsed.chave,
                });
              }
            }}
          >
            Analisar payload
          </Button>
        </div>
      </div>
      {result ? (
        result.ok ? (
          <>
            <ResultPanel title="Copia e cola">
              <Textarea readOnly value={payload} rows={4} className="font-mono text-xs" />
              <CopyButton text={payload} />
            </ResultPanel>
            {qrSvg ? (
              <ResultPanel title="QR Code (SVG)">
                <div dangerouslySetInnerHTML={{ __html: qrSvg }} />
              </ResultPanel>
            ) : null}
          </>
        ) : (
          <p className="text-destructive">{result.error}</p>
        )
      ) : null}
    </BrasilShell>
  );
}
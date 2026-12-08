import type { ReactNode } from "react";
import { useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ptBR } from "@/lib/i18n/pt-BR";

export function BrasilShell({
  children,
  output,
}: {
  children: ReactNode;
  output?: string;
}) {
  return (
    <div className="space-y-6">
      {children}
      {output ? (
        <ResultPanel title="Resultado">
          <p className="font-mono text-sm break-all">{output}</p>
          <CopyButton text={output} />
        </ResultPanel>
      ) : null}
      <p className="text-muted-foreground text-sm">{ptBR.brasilDisclaimer}</p>
    </div>
  );
}

export function MaskToggle({
  masked,
  setMasked,
}: {
  masked: boolean;
  setMasked: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox
        id="masked"
        checked={masked}
        onCheckedChange={(v) => setMasked(v === true)}
      />
      <Label htmlFor="masked">Com máscara</Label>
    </div>
  );
}

export function useMasked(defaultOn = true) {
  return useState(defaultOn);
}

export function FieldBox({ children }: { children: ReactNode }) {
  return <div className="space-y-4 rounded-lg border p-4">{children}</div>;
}

export function ValidateField({
  label,
  value,
  setValue,
  onValidate,
  valid,
  message,
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  onValidate: () => void;
  valid: boolean | null;
  message: string;
}) {
  return (
    <FieldBox>
      <div>
        <Label htmlFor="val">{label}</Label>
        <Input
          id="val"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-2"
        />
      </div>
      <Button type="button" onClick={onValidate}>
        Validar
      </Button>
      {valid !== null ? (
        <p className={valid ? "text-green-600" : "text-destructive"}>{message}</p>
      ) : null}
    </FieldBox>
  );
}

export function SummaryCard({ text }: { text: string }) {
  return (
    <ResultPanel title="Resumo">
      <Textarea readOnly value={text} rows={12} className="font-mono text-xs" />
      <CopyButton text={text} />
    </ResultPanel>
  );
}
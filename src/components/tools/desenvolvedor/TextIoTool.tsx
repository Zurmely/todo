import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function TextIoTool({
  inputLabel,
  outputLabel,
  input,
  onInput,
  compute,
}: {
  inputLabel: string;
  outputLabel: string;
  input: string;
  onInput: (v: string) => void;
  compute: (text: string) => { output: string; error?: string };
}) {
  const { output, error } = useMemo(() => compute(input), [compute, input]);
  const [touched, setTouched] = useState(false);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="tool-input">{inputLabel}</Label>
        <Textarea
          id="tool-input"
          value={input}
          onChange={(e) => {
            setTouched(true);
            onInput(e.target.value);
          }}
          rows={12}
          className="font-mono text-sm"
          placeholder="Cole ou digite aqui…"
        />
      </div>
      <ResultPanel title={outputLabel}>
        {error ? (
          <p className="text-destructive text-sm" role="alert">
            {error}
          </p>
        ) : !touched && !input ? (
          <p className="text-muted-foreground text-sm">Informe um valor para ver o resultado.</p>
        ) : (
          <pre className="bg-muted max-h-80 overflow-auto rounded-md p-3 font-mono text-sm whitespace-pre-wrap">
            {output}
          </pre>
        )}
        {output && !error ? <CopyButton text={output} /> : null}
      </ResultPanel>
    </div>
  );
}
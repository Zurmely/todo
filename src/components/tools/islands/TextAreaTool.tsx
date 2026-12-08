import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function TextAreaTool({
  inputLabel,
  outputLabel,
  placeholder,
  transform,
  emptyMessage = "Digite o texto acima para ver o resultado.",
}: {
  inputLabel: string;
  outputLabel: string;
  placeholder?: string;
  transform: (value: string) => string;
  emptyMessage?: string;
}) {
  const [input, setInput] = useState("");

  const output = useMemo(() => {
    if (!input.trim()) return "";
    try {
      return transform(input);
    } catch {
      return "";
    }
  }, [input, transform]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="tool-input">{inputLabel}</Label>
        <Textarea
          id="tool-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          className="min-h-40 font-mono text-sm"
        />
      </div>
      <ResultPanel title={outputLabel}>
        {output ? (
          <div className="space-y-3">
            <pre className="whitespace-pre-wrap break-words text-sm">{output}</pre>
            <CopyButton text={output} />
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">{emptyMessage}</p>
        )}
      </ResultPanel>
    </div>
  );
}
import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { addLineNumbers, removeLineNumbers } from "@/lib/texto/line-numbers";

export default function LineNumbers() {
  const [text, setText] = useState("");
  const [start, setStart] = useState("1");
  const [mode, setMode] = useState<"add" | "remove">("add");

  const startNum = useMemo(() => {
    const n = Number.parseInt(start, 10);
    return Number.isFinite(n) && n > 0 ? n : 1;
  }, [start]);

  const output = useMemo(() => {
    if (!text) return "";
    if (mode === "add") return addLineNumbers(text, { start: startNum });
    return removeLineNumbers(text);
  }, [text, mode, startNum]);

  return (
    <div className="space-y-6">
      <Tabs value={mode} onValueChange={(v) => setMode(v as "add" | "remove")}>
        <TabsList>
          <TabsTrigger value="add">Adicionar numeração</TabsTrigger>
          <TabsTrigger value="remove">Remover numeração</TabsTrigger>
        </TabsList>
        <TabsContent value="add" className="mt-4 space-y-2">
          <Label htmlFor="line-start">Começar em</Label>
          <Input
            id="line-start"
            type="number"
            min={1}
            inputMode="numeric"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="max-w-[8rem]"
          />
        </TabsContent>
      </Tabs>

      <div className="space-y-2">
        <Label htmlFor="line-text">Texto</Label>
        <Textarea
          id="line-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-40 font-mono text-sm"
          placeholder="Cole ou digite o texto…"
        />
      </div>

      <ResultPanel title={mode === "add" ? "Texto numerado" : "Texto sem numeração"}>
        {text ? (
          <div className="space-y-3">
            <pre className="whitespace-pre-wrap break-words text-sm">{output}</pre>
            {output ? <CopyButton text={output} /> : null}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">Digite o texto acima para ver o resultado.</p>
        )}
      </ResultPanel>

      {mode === "add" && !Number.isFinite(Number.parseInt(start, 10)) && start !== "" ? (
        <p className="text-destructive text-sm" role="alert">
          Use um número válido para começar a contagem (mínimo 1).
        </p>
      ) : null}
    </div>
  );
}
import { useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { md5Hex, sha1Hex } from "@/lib/seguranca/hash";

export function HashTool({ algorithm }: { algorithm: "md5" | "sha1" }) {
  const [input, setInput] = useState("");
  const [hash, setHash] = useState("");
  const [error, setError] = useState("");

  async function compute() {
    if (!input.trim()) {
      setError("Digite um texto para codificar.");
      setHash("");
      return;
    }
    setError("");
    setHash(
      algorithm === "md5" ? md5Hex(input) : await sha1Hex(input),
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="hash-input">Texto</Label>
        <Textarea
          id="hash-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={5}
        />
      </div>
      <Button type="button" onClick={() => void compute()}>
        Calcular {algorithm.toUpperCase()}
      </Button>
      {error ? <p className="text-destructive text-sm">{error}</p> : null}
      {hash ? (
        <ResultPanel title="Hash">
          <p className="font-mono text-sm break-all">{hash}</p>
          <CopyButton text={hash} />
        </ResultPanel>
      ) : null}
    </div>
  );
}
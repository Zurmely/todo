import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { analyzeSentences } from "@/lib/texto/sentences";

export default function SentenceCounter() {
  const [text, setText] = useState("");
  const analysis = useMemo(() => analyzeSentences(text), [text]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="sent-text">Texto</Label>
        <Textarea
          id="sent-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-40 text-sm"
          placeholder="Frases separadas por . ! ou ?"
        />
      </div>

      {text.trim() ? (
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">Frases: {analysis.count}</Badge>
          <Badge variant="secondary">
            Média de palavras: {analysis.averageWords.toFixed(1)}
          </Badge>
          <Badge variant="secondary">
            Média de caracteres: {analysis.averageChars.toFixed(1)}
          </Badge>
          <Badge variant="outline">{analysis.readabilityLabel}</Badge>
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">Cole ou digite um texto para contar frases.</p>
      )}
    </div>
  );
}
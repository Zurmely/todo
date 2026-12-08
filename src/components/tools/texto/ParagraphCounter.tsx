import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { analyzeParagraphs } from "@/lib/texto/paragraphs";

export default function ParagraphCounter() {
  const [text, setText] = useState("");
  const analysis = useMemo(() => analyzeParagraphs(text), [text]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="para-text">Texto</Label>
        <Textarea
          id="para-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-40 text-sm"
          placeholder="Parágrafos separados por uma linha em branco…"
        />
      </div>

      {text.trim() ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Parágrafos: {analysis.count}</Badge>
            <Badge variant="secondary">
              Média de palavras: {analysis.averageWords.toFixed(1)}
            </Badge>
          </div>
          {analysis.wordsPerParagraph.length > 0 ? (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Palavras por parágrafo</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal space-y-1 pl-5 text-sm">
                  {analysis.wordsPerParagraph.map((n, i) => (
                    <li key={i}>{n} palavra{n === 1 ? "" : "s"}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          ) : null}
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">Cole ou digite um texto para analisar.</p>
      )}
    </div>
  );
}
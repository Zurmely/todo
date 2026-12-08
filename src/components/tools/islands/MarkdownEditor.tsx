import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { markdownToHtml, sanitizeToolHtml } from "@/lib/texto/markdown";

export default function MarkdownEditor() {
  const [markdown, setMarkdown] = useState("# Olá\n\nEscreva **Markdown** com pré-visualização ao vivo no navegador.");

  const html = useMemo(() => sanitizeToolHtml(markdownToHtml(markdown)), [markdown]);

  return (
    <Tabs defaultValue="split" className="w-full">
      <TabsList>
        <TabsTrigger value="split">Editor</TabsTrigger>
        <TabsTrigger value="preview">Pré-visualização</TabsTrigger>
      </TabsList>
      <TabsContent value="split" className="grid gap-4 lg:grid-cols-2">
        <Folder label="Markdown" value={markdown} onChange={setMarkdown} />
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pré-visualização</CardTitle>
          </CardHeader>
          <CardContent
            className="prose prose-sm dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </Card>
      </TabsContent>
      <TabsContent value="preview">
        <Card>
          <CardContent className="pt-6">
            <div
              className="prose prose-sm dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: html }}
            />
            <div className="mt-4">
              <CopyButton text={markdown} label="Copiar Markdown" />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

function Folder({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Label className="sr-only" htmlFor="md-input">
          {label}
        </Label>
        <Textarea
          id="md-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[320px] font-mono text-sm"
        />
      </CardContent>
    </Card>
  );
}

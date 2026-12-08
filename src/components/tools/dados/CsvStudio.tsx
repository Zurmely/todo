import * as React from "react";
import { toast } from "sonner";

import { CopyButton } from "@/components/tools/CopyButton";
import { DropZone } from "@/components/tools/DropZone";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { downloadText } from "@/lib/client/download";
import { readAsText } from "@/lib/client/file";
import {
  cleanCsvRows,
  parseCsv,
  profileCsv,
  stringifyCsv,
  type CsvTable,
} from "@/lib/dados/csv";

export default function CsvStudio() {
  const [text, setText] = React.useState("nome,valor\nAlpha,10\nBeta,20\nGamma,30");
  const [table, setTable] = React.useState<CsvTable>(() => parseCsv("nome,valor\nAlpha,10\nBeta,20\nGamma,30"));

  const loadText = (value: string) => {
    try {
      const parsed = parseCsv(value);
      setText(value);
      setTable(parsed);
    } catch {
      toast.error("Não foi possível ler o CSV.");
    }
  };

  const profile = profileCsv(table);

  return (
    <Tabs defaultValue="dados" className="space-y-4">
      <TabsList>
        <TabsTrigger value="dados">Dados</TabsTrigger>
        <TabsTrigger value="perfil">Perfil</TabsTrigger>
        <TabsTrigger value="limpar">Limpar</TabsTrigger>
      </TabsList>
      <TabsContent value="dados" className="space-y-4">
        <DropZone
          accept=".csv,text/csv,text/plain"
          onFiles={(files) => {
            void readAsText(files[0]!).then(loadText);
          }}
          label="Arraste um CSV ou cole abaixo"
        />
        <Textarea
          className="min-h-40 font-mono text-sm"
          value={text}
          onChange={(e) => loadText(e.target.value)}
        />
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b">
                {table.headers.map((h) => (
                  <th key={h} className="px-3 py-2 text-left font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.slice(0, 200).map((row, i) => (
                <tr key={i} className="border-b last:border-0">
                  {table.headers.map((_, j) => (
                    <td key={j} className="px-3 py-1.5">
                      {row[j] ?? ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={stringifyCsv(table)} label="Copiar CSV" />
          <Button type="button" onClick={() => downloadText(stringifyCsv(table), "dados.csv", "text/csv")}>
            Baixar CSV
          </Button>
        </div>
      </TabsContent>
      <TabsContent value="perfil">
        <Card>
          <CardHeader>
            <CardTitle>Colunas ({table.rows.length} linhas)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {profile.map((col) => (
              <div key={col.name} className="border-border rounded-md border p-3">
                <p className="font-medium">{col.name}</p>
                <p className="text-muted-foreground">
                  Preenchidos: {col.nonEmpty} · Únicos: {col.unique}
                </p>
                <p className="text-muted-foreground">Amostra: {col.sample.join(", ") || "—"}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="limpar">
        <Button
          type="button"
          onClick={() => {
            const cleaned = cleanCsvRows(table);
            const out = stringifyCsv(cleaned);
            loadText(out);
            toast.success("Linhas vazias removidas.");
          }}
        >
          Remover linhas vazias e espaços
        </Button>
      </TabsContent>
    </Tabs>
  );
}
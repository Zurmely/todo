import * as React from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { DropZone } from "@/components/tools/DropZone";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatBytes, inspectFile, type FileInspection } from "@/lib/arquivos/inspect";
import { recordRecentFile } from "@/lib/client/recent-files";

export default function FileInspector() {
  const [info, setInfo] = React.useState<FileInspection | null>(null);

  return (
    <div className="space-y-4">
      <DropZone
        accept="*/*"
        onFiles={(files) => {
          const file = files[0];
          if (!file) return;
          void inspectFile(file).then((result) => {
            setInfo(result);
            void recordRecentFile({
              name: file.name,
              mime: file.type || "application/octet-stream",
              size: file.size,
              href: "/arquivos/file-inspector",
            });
          });
        }}
        label="Arraste qualquer arquivo para inspecionar"
      />
      {info ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Metadados</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Nome:</span> {info.name}
              </p>
              <p>
                <span className="text-muted-foreground">Tamanho:</span> {formatBytes(info.size)}
              </p>
              <p>
                <span className="text-muted-foreground">MIME (navegador):</span> {info.browserMime}
              </p>
              <p>
                <span className="text-muted-foreground">MIME (assinatura):</span>{" "}
                {info.sniffedMime ?? "—"}
              </p>
              <p>
                <span className="text-muted-foreground">Extensão:</span> {info.extension || "—"}
              </p>
              <p>
                <span className="text-muted-foreground">Assinatura:</span> {info.signatureLabel ?? "—"}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Hex (início)</CardTitle>
              <CopyButton text={info.hexPreview} label="Copiar" />
            </CardHeader>
            <CardContent>
              <pre className="bg-muted max-h-72 overflow-auto rounded-md p-3 font-mono text-xs">
                {info.hexPreview}
              </pre>
            </CardContent>
          </Card>
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">Nenhum arquivo selecionado.</p>
      )}
    </div>
  );
}
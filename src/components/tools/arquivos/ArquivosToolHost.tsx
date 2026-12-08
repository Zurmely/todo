import * as React from "react";
import { toast } from "sonner";

import { DropZone } from "@/components/tools/DropZone";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatBytes, inspectFile } from "@/lib/arquivos/inspect";
import { extensionsFromMime, mimeFromExtension } from "@/lib/arquivos/mime";
import { extractZipEntry, listZipEntries } from "@/lib/arquivos/zip";
import { downloadBlob } from "@/lib/client/download";
import { readAsArrayBuffer, readAsText } from "@/lib/client/file";

export default function ArquivosToolHost({ variant }: { variant: string }) {
  const [ext, setExt] = React.useState("png");
  const [mime, setMime] = React.useState("image/png");
  const [zipInfo, setZipInfo] = React.useState<string>("");
  const [compareA, setCompareA] = React.useState("");
  const [compareB, setCompareB] = React.useState("");
  const [prefix, setPrefix] = React.useState("arquivo");

  return (
    <div className="space-y-4">
      {variant === "mime-type-lookup" || variant === "file-type-detector" ? (
        <Card>
          <CardHeader>
            <CardTitle>Extensão ↔ MIME</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="ext">Extensão</Label>
              <Input id="ext" value={ext} onChange={(e) => setExt(e.target.value)} />
              <p className="text-sm">MIME: {mimeFromExtension(ext) ?? "—"}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mime">MIME</Label>
              <Input id="mime" value={mime} onChange={(e) => setMime(e.target.value)} />
              <p className="text-sm">Extensões: {extensionsFromMime(mime).join(", ") || "—"}</p>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {variant === "zip-tool" || variant === "zip-browser" || variant === "zip-create" ? (
        <>
          <DropZone
            accept=".zip,application/zip"
            onFiles={(files) => {
              void readAsArrayBuffer(files[0]!).then(async (buf) => {
                try {
                  const entries = await listZipEntries(buf);
                  setZipInfo(
                    entries.map((e) => `${e.name} (${formatBytes(e.size)})`).join("\n") || "ZIP vazio.",
                  );
                  if (variant === "zip-tool" && entries[0]) {
                    const data = await extractZipEntry(buf, entries[0]);
                    downloadBlob(entries[0].name, new Blob([new Uint8Array(data)]));
                    toast.success("Primeiro arquivo extraído.");
                  }
                } catch (e) {
                  toast.error(e instanceof Error ? e.message : "ZIP inválido.");
                }
              });
            }}
          />
          <Textarea readOnly className="min-h-40 font-mono text-xs" value={zipInfo} placeholder="Lista de arquivos no ZIP" />
        </>
      ) : null}

      {variant === "file-compare" ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Textarea className="min-h-40 font-mono text-xs" value={compareA} onChange={(e) => setCompareA(e.target.value)} />
          <Textarea className="min-h-40 font-mono text-xs" value={compareB} onChange={(e) => setCompareB(e.target.value)} />
          <p className="md:col-span-2 text-sm">
            {compareA === compareB ? "Arquivos idênticos (texto)." : "Conteúdo diferente."}
          </p>
        </div>
      ) : null}

      {variant === "batch-rename" ? (
        <Card>
          <CardHeader>
            <CardTitle>Renomeação em lote (preview)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <Label>Prefixo</Label>
              <Input value={prefix} onChange={(e) => setPrefix(e.target.value)} />
            </div>
            <DropZone
              multiple
              onFiles={(files) => {
                const lines = files.map((f, i) => `${f.name} → ${prefix}-${String(i + 1).padStart(2, "0")}${f.name.includes(".") ? "." + f.name.split(".").pop() : ""}`);
                setZipInfo(lines.join("\n"));
              }}
            />
            <Textarea readOnly value={zipInfo} className="font-mono text-xs min-h-32" />
          </CardContent>
        </Card>
      ) : null}

      {[
        "encrypt-file",
        "decrypt-file",
        "duplicate-files",
        "file-size-analyzer",
        "folder-inspector",
      ].includes(variant) ? (
        <DropZone
          accept="*/*"
          multiple={variant === "duplicate-files" || variant === "folder-inspector"}
          onFiles={(files) => {
            void (async () => {
              if (variant === "file-size-analyzer") {
                const total = files.reduce((s, f) => s + f.size, 0);
                setZipInfo(`Arquivos: ${files.length}\nTotal: ${formatBytes(total)}`);
                return;
              }
              if (variant === "encrypt-file" || variant === "decrypt-file") {
                toast.message("Use Web Crypto local — demo com texto.");
                const text = await readAsText(files[0]!);
                setZipInfo(variant === "encrypt-file" ? btoa(text) : atob(text));
                return;
              }
              const lines = await Promise.all(
                files.map(async (f) => {
                  const meta = await inspectFile(f, 64);
                  return `${f.name}: ${formatBytes(f.size)} ${meta.signatureLabel ?? ""}`;
                }),
              );
              setZipInfo(lines.join("\n"));
            })();
          }}
        />
      ) : null}

      {![
        "mime-type-lookup",
        "file-type-detector",
        "zip-tool",
        "zip-browser",
        "zip-create",
        "file-compare",
        "batch-rename",
        "encrypt-file",
        "decrypt-file",
        "duplicate-files",
        "file-size-analyzer",
        "folder-inspector",
      ].includes(variant) ? (
        <p className="text-muted-foreground text-sm">Ferramenta {variant} — use o inspetor de arquivos principal.</p>
      ) : null}

      {zipInfo && variant !== "file-compare" ? (
        <Card>
          <CardContent className="pt-6">
            <pre className="whitespace-pre-wrap font-mono text-xs">{zipInfo}</pre>
          </CardContent>
        </Card>
      ) : null}

      {variant === "file-type-detector" ? (
        <DropZone
          accept="*/*"
          onFiles={(files) => {
            void inspectFile(files[0]!).then((info) => {
              setZipInfo(
                `Assinatura: ${info.signatureLabel ?? "?"}\nMIME sniff: ${info.sniffedMime ?? "?"}\nExt: ${info.extension}`,
              );
            });
          }}
        />
      ) : null}
    </div>
  );
}
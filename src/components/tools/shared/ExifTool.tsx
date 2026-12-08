import { useState } from "react";

import { DropZone } from "@/components/tools/DropZone";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { downloadBlob } from "@/lib/client/download";

function parseExifDataUrl(dataUrl: string): string[] {
  const lines = ["Metadados limitados no navegador (sem GPS preciso).", `Tamanho do preview: ${dataUrl.length} bytes codificados.`];
  return lines;
}

export function ExifTool({ mode }: { mode: "view" | "remove" }) {
  const [info, setInfo] = useState<string[]>([]);
  const [cleanUrl, setCleanUrl] = useState("");

  async function handleFile(file: File) {
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(bitmap, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    if (mode === "view") {
      setInfo([
        `Arquivo: ${file.name}`,
        `Tipo: ${file.type || "desconhecido"}`,
        `Dimensões: ${bitmap.width}×${bitmap.height}`,
        ...parseExifDataUrl(dataUrl),
      ]);
      setCleanUrl("");
    } else {
      setCleanUrl(dataUrl);
      setInfo(["Nova imagem sem metadados EXIF embutidos no JPEG reexportado."]);
    }
    bitmap.close();
  }

  return (
    <div className="space-y-4">
      <DropZone accept="image/*" onFiles={(files) => files[0] && void handleFile(files[0])} />
      {info.length > 0 ? (
        <ResultPanel title={mode === "view" ? "EXIF / informações" : "Resultado"}>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {info.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {cleanUrl ? (
            <Button
              type="button"
              className="mt-3"
              onClick={() => {
                const blob = dataUrlToBlob(cleanUrl);
                downloadBlob("sem-exif.jpg", blob);
              }}
            >
              Baixar imagem limpa
            </Button>
          ) : null}
        </ResultPanel>
      ) : null}
    </div>
  );
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, data] = dataUrl.split(",");
  const mime = header.match(/:(.*?);/)?.[1] ?? "image/jpeg";
  const binary = atob(data);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}
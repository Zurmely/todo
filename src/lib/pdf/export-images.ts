import { openPdfJs, renderPageToCanvas } from "./render";

export type ImageExportFormat = "png" | "jpeg" | "webp";

export async function pdfPagesToImages(
  buffer: ArrayBuffer,
  format: ImageExportFormat,
  scale = 2,
  password?: string,
): Promise<Blob[]> {
  const doc = await openPdfJs(buffer, password);
  const mime =
    format === "png" ? "image/png" : format === "jpeg" ? "image/jpeg" : "image/webp";
  const quality = format === "png" ? undefined : 0.92;
  const canvas = document.createElement("canvas");
  const blobs: Blob[] = [];

  for (let i = 1; i <= doc.numPages; i++) {
    await renderPageToCanvas(doc, i, canvas, scale);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("Falha ao exportar página."))),
        mime,
        quality,
      );
    });
    blobs.push(blob);
  }
  return blobs;
}
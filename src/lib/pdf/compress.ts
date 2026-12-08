import { PDFDocument } from "pdf-lib";

import { openPdfJs, renderPageToCanvas } from "./render";

export type CompressQuality = "low" | "medium" | "high";

const SCALE: Record<CompressQuality, number> = {
  low: 0.9,
  medium: 1.2,
  high: 1.8,
};

const JPEG_QUALITY: Record<CompressQuality, number> = {
  low: 0.45,
  medium: 0.62,
  high: 0.78,
};

/** Rasterize pages and rebuild PDF to reduce size (client-side). */
export async function compressPdf(
  buffer: ArrayBuffer,
  quality: CompressQuality,
  password?: string,
): Promise<Blob> {
  const source = await openPdfJs(buffer, password);
  const out = await PDFDocument.create();
  const scale = SCALE[quality];
  const jpegQ = JPEG_QUALITY[quality];

  const canvas = document.createElement("canvas");
  for (let i = 1; i <= source.numPages; i++) {
    await renderPageToCanvas(source, i, canvas, scale);
    const jpeg = await new Promise<Uint8Array>((resolve, reject) => {
      canvas.toBlob(
        async (blob) => {
          if (!blob) {
            reject(new Error("Falha ao comprimir a página."));
            return;
          }
          resolve(new Uint8Array(await blob.arrayBuffer()));
        },
        "image/jpeg",
        jpegQ,
      );
    });
    const page = out.addPage([canvas.width, canvas.height]);
    const image = await out.embedJpg(jpeg);
    page.drawImage(image, { x: 0, y: 0, width: canvas.width, height: canvas.height });
  }

  const bytes = await out.save();
  return new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
}
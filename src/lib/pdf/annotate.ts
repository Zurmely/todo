import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

import { loadPdfDocument, pdfToBlob } from "./io";

export async function addTextToPages(
  buffer: ArrayBuffer,
  text: string,
  pageIndexes: number[],
  options: { size?: number; x?: number; y?: number; password?: string } = {},
): Promise<Blob> {
  if (!text.trim()) throw new Error("Digite o texto a adicionar.");
  const doc = await loadPdfDocument(buffer, { password: options.password });
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const size = options.size ?? 12;
  for (const index of pageIndexes) {
    const page = doc.getPage(index);
    const { height } = page.getSize();
    page.drawText(text, {
      x: options.x ?? 48,
      y: options.y ?? height - 48,
      size,
      font,
      color: rgb(0, 0, 0),
    });
  }
  return pdfToBlob(doc);
}

export async function addImageToPages(
  buffer: ArrayBuffer,
  imageBytes: ArrayBuffer,
  mime: string,
  pageIndexes: number[],
  rect: { x: number; y: number; width: number; height: number },
  password?: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  const image =
    mime === "image/png"
      ? await doc.embedPng(imageBytes)
      : await doc.embedJpg(imageBytes);
  for (const index of pageIndexes) {
    const page = doc.getPage(index);
    page.drawImage(image, rect);
  }
  return pdfToBlob(doc);
}

export async function redactRectangles(
  buffer: ArrayBuffer,
  pageRects: { pageIndex: number; x: number; y: number; width: number; height: number }[],
  password?: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  for (const { pageIndex, x, y, width, height } of pageRects) {
    const page = doc.getPage(pageIndex);
    page.drawRectangle({
      x,
      y,
      width,
      height,
      color: rgb(0, 0, 0),
      borderWidth: 0,
    });
  }
  return pdfToBlob(doc);
}

// fix typo height in type
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

import { loadPdfDocument, pdfToBlob } from "./io";
import { openPdfJs, extractText } from "./render";

export async function interleaveScanPair(
  frontBuffer: ArrayBuffer,
  backBuffer: ArrayBuffer,
): Promise<Blob> {
  const front = await loadPdfDocument(frontBuffer);
  const back = await loadPdfDocument(backBuffer);
  const doc = await PDFDocument.create();
  const max = Math.max(front.getPageCount(), back.getPageCount());
  for (let i = 0; i < max; i++) {
    if (i < front.getPageCount()) {
      const [p] = await doc.copyPages(front, [i]);
      doc.addPage(p);
    }
    if (i < back.getPageCount()) {
      const [p] = await doc.copyPages(back, [i]);
      doc.addPage(p);
    }
  }
  return pdfToBlob(doc);
}

export async function comparePdfText(
  a: ArrayBuffer,
  b: ArrayBuffer,
): Promise<{ equal: boolean; summary: string }> {
  const docA = await openPdfJs(a);
  const docB = await openPdfJs(b);
  const textA = await extractText(docA);
  const textB = await extractText(docB);
  const equal = textA.trim() === textB.trim();
  const summary = equal
    ? "Os textos extraídos são idênticos."
    : `Diferença detectada. PDF A: ${docA.numPages} páginas, ${textA.length} caracteres. PDF B: ${docB.numPages} páginas, ${textB.length} caracteres.`;
  return { equal, summary };
}

export async function bookletReorder(buffer: ArrayBuffer, password?: string): Promise<Blob> {
  const src = await loadPdfDocument(buffer, { password });
  const count = src.getPageCount();
  const padded = count % 4 === 0 ? count : count + (4 - (count % 4));
  const order: number[] = [];
  for (let i = 0; i < padded / 2; i += 2) {
    order.push(padded - 1 - i);
    order.push(i);
    if (i + 1 < padded) order.push(i + 1);
    if (padded - 2 - i >= 0) order.push(padded - 2 - i);
  }
  const doc = await PDFDocument.create();
  const valid = order.filter((i) => i < count);
  const copied = await doc.copyPages(src, valid);
  for (const page of copied) doc.addPage(page);
  return pdfToBlob(doc);
}

export async function nUpPdf(
  buffer: ArrayBuffer,
  perSheet: 2 | 4,
  password?: string,
): Promise<Blob> {
  const src = await loadPdfDocument(buffer, { password });
  const doc = await PDFDocument.create();
  const indices = src.getPageIndices();
  const cols = perSheet === 2 ? 1 : 2;
  const rows = perSheet === 2 ? 2 : 2;

  for (let i = 0; i < indices.length; i += perSheet) {
    const sheet = doc.addPage([595.28, 841.89]);
    const chunk = indices.slice(i, i + perSheet);
    const cellW = sheet.getWidth() / cols;
    const cellH = sheet.getHeight() / rows;
    for (let j = 0; j < chunk.length; j++) {
      const [copied] = await doc.copyPages(src, [chunk[j]]);
      const embedded = await doc.embedPage(copied);
      const col = j % cols;
      const row = Math.floor(j / cols);
      const scale = Math.min(cellW / embedded.width, cellH / embedded.height) * 0.9;
      sheet.drawPage(embedded, {
        x: col * cellW + 8,
        y: sheet.getHeight() - (row + 1) * cellH + 8,
        width: embedded.width * scale,
        height: embedded.height * scale,
      });
    }
  }
  return pdfToBlob(doc);
}

export async function addHeaderFooter(
  buffer: ArrayBuffer,
  header: string,
  footer: string,
  password?: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    if (header.trim()) {
      page.drawText(header, { x: 48, y: height - 32, size: 10, font, color: rgb(0.2, 0.2, 0.2) });
    }
    if (footer.trim()) {
      page.drawText(footer, { x: 48, y: 20, size: 10, font, color: rgb(0.2, 0.2, 0.2) });
    }
  }
  return pdfToBlob(doc);
}
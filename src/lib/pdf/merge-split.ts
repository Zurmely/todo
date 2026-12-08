import { PDFDocument } from "pdf-lib";

import { loadPdfDocument, pdfToBlob } from "./io";

export async function mergePdfBuffers(buffers: ArrayBuffer[]): Promise<Blob> {
  if (buffers.length === 0) {
    throw new Error("Selecione ao menos um PDF.");
  }
  const merged = await PDFDocument.create();
  for (const buffer of buffers) {
    const src = await loadPdfDocument(buffer);
    const copied = await merged.copyPages(src, src.getPageIndices());
    for (const page of copied) merged.addPage(page);
  }
  return pdfToBlob(merged);
}

export async function splitPdfByRanges(
  buffer: ArrayBuffer,
  ranges: number[][],
  password?: string,
): Promise<Blob[]> {
  const src = await loadPdfDocument(buffer, { password });
  const out: Blob[] = [];
  for (const indices of ranges) {
    const doc = await PDFDocument.create();
    const copied = await doc.copyPages(src, indices);
    for (const page of copied) doc.addPage(page);
    out.push(await pdfToBlob(doc));
  }
  return out;
}

export async function extractPages(
  buffer: ArrayBuffer,
  pageIndexes: number[],
  password?: string,
): Promise<Blob> {
  const src = await loadPdfDocument(buffer, { password });
  const doc = await PDFDocument.create();
  const copied = await doc.copyPages(src, pageIndexes);
  for (const page of copied) doc.addPage(page);
  return pdfToBlob(doc);
}
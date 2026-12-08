import { degrees, PDFDocument, type Rotation } from "pdf-lib";

import { loadPdfDocument, pdfToBlob } from "./io";

export async function rotatePages(
  buffer: ArrayBuffer,
  pageIndexes: number[],
  angle: 90 | 180 | 270,
  password?: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  const rotation = degrees(angle) as Rotation;
  for (const index of pageIndexes) {
    const page = doc.getPage(index);
    page.setRotation(rotation);
  }
  return pdfToBlob(doc);
}

export async function deletePages(
  buffer: ArrayBuffer,
  deleteIndexes: number[],
  password?: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  const toDelete = [...new Set(deleteIndexes)].sort((a, b) => b - a);
  for (const index of toDelete) {
    doc.removePage(index);
  }
  if (doc.getPageCount() === 0) {
    throw new Error("O PDF precisa ter ao menos uma página.");
  }
  return pdfToBlob(doc);
}

export async function duplicatePages(
  buffer: ArrayBuffer,
  pageIndexes: number[],
  password?: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  const insertions: { after: number; copy: number }[] = [];
  for (const index of pageIndexes) {
    insertions.push({ after: index, copy: index });
  }
  insertions.sort((a, b) => b.after - a.after);
  for (const { after, copy } of insertions) {
    const [page] = await doc.copyPages(doc, [copy]);
    doc.insertPage(after + 1, page);
  }
  return pdfToBlob(doc);
}

export async function reorderPages(
  buffer: ArrayBuffer,
  newOrder: number[],
  password?: string,
): Promise<Blob> {
  const src = await loadPdfDocument(buffer, { password });
  const count = src.getPageCount();
  if (newOrder.length !== count) {
    throw new Error("A nova ordem deve incluir todas as páginas.");
  }
  const doc = await PDFDocument.create();
  const copied = await doc.copyPages(src, newOrder);
  for (const page of copied) doc.addPage(page);
  return pdfToBlob(doc);
}

export async function reversePages(buffer: ArrayBuffer, password?: string): Promise<Blob> {
  const src = await loadPdfDocument(buffer, { password });
  const indices = src.getPageIndices().reverse();
  const doc = await PDFDocument.create();
  const copied = await doc.copyPages(src, indices);
  for (const page of copied) doc.addPage(page);
  return pdfToBlob(doc);
}

export function oddPageIndexes(count: number): number[] {
  return Array.from({ length: count }, (_, i) => i).filter((i) => i % 2 === 0);
}

export function evenPageIndexes(count: number): number[] {
  return Array.from({ length: count }, (_, i) => i).filter((i) => i % 2 === 1);
}
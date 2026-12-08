import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

import { PAGE_SIZE_PTS, type PageSizeName } from "./constants";
import { loadPdfDocument, pdfToBlob } from "./io";

export async function resizeAllPages(
  buffer: ArrayBuffer,
  sizeName: PageSizeName,
  password?: string,
): Promise<Blob> {
  const [targetW, targetH] = PAGE_SIZE_PTS[sizeName];
  const src = await loadPdfDocument(buffer, { password });
  const doc = await PDFDocument.create();
  for (const index of src.getPageIndices()) {
    const [page] = await doc.copyPages(src, [index]);
    const { width, height } = page.getSize();
    const scale = Math.min(targetW / width, targetH / height);
    page.setSize(targetW, targetH);
    page.scale(scale, scale);
    doc.addPage(page);
  }
  return pdfToBlob(doc);
}

export async function addMargins(
  buffer: ArrayBuffer,
  marginPt: number,
  password?: string,
): Promise<Blob> {
  const src = await loadPdfDocument(buffer, { password });
  const doc = await PDFDocument.create();
  for (const index of src.getPageIndices()) {
    const [page] = await doc.copyPages(src, [index]);
    const { width, height } = page.getSize();
    page.setSize(width + marginPt * 2, height + marginPt * 2);
    page.translateContent(marginPt, marginPt);
    doc.addPage(page);
  }
  return pdfToBlob(doc);
}

export async function addPageNumbers(
  buffer: ArrayBuffer,
  password?: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  pages.forEach((page, i) => {
    const { width } = page.getSize();
    const label = `${i + 1} / ${pages.length}`;
    page.drawText(label, {
      x: width / 2 - 20,
      y: 24,
      size: 10,
      font,
      color: rgb(0.2, 0.2, 0.2),
    });
  });
  return pdfToBlob(doc);
}

export async function addBatesNumbers(
  buffer: ArrayBuffer,
  prefix: string,
  start: number,
  password?: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  const font = await doc.embedFont(StandardFonts.Courier);
  let n = start;
  for (const page of doc.getPages()) {
    const label = `${prefix}${String(n).padStart(6, "0")}`;
    page.drawText(label, {
      x: 24,
      y: 20,
      size: 9,
      font,
      color: rgb(0, 0, 0),
    });
    n++;
  }
  return pdfToBlob(doc);
}

export async function flattenForms(buffer: ArrayBuffer, password?: string): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  const form = doc.getForm();
  form.flatten();
  return pdfToBlob(doc);
}

export async function cropPageMargins(
  buffer: ArrayBuffer,
  cropPt: number,
  password?: string,
): Promise<Blob> {
  const src = await loadPdfDocument(buffer, { password });
  const doc = await PDFDocument.create();
  for (const index of src.getPageIndices()) {
    const [page] = await doc.copyPages(src, [index]);
    const { width, height } = page.getSize();
  const newW = Math.max(72, width - cropPt * 2);
    const newH = Math.max(72, height - cropPt * 2);
    page.setCropBox(cropPt, cropPt, newW, newH);
    page.setMediaBox(cropPt, cropPt, newW, newH);
    doc.addPage(page);
  }
  return pdfToBlob(doc);
}
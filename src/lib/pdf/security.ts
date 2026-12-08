import { PDFDocument } from "pdf-lib";

import { loadPdfDocument, pdfToBlob } from "./io";

export async function unlockPdf(
  buffer: ArrayBuffer,
  password: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  const bytes = await doc.save();
  const unlocked = await PDFDocument.load(bytes);
  return pdfToBlob(unlocked);
}

export async function protectPdf(
  buffer: ArrayBuffer,
  userPassword: string,
  ownerPassword?: string,
): Promise<Blob> {
  if (!userPassword.trim()) {
    throw new Error("Informe uma senha para proteger o PDF.");
  }
  const doc = await loadPdfDocument(buffer);
  const bytes = await doc.save({
    userPassword,
    ownerPassword: ownerPassword?.trim() || userPassword,
  } as Parameters<typeof doc.save>[0]);
  return new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
}

export async function changePdfPassword(
  buffer: ArrayBuffer,
  currentPassword: string,
  nextPassword: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password: currentPassword });
  const bytes = await doc.save({
    userPassword: nextPassword,
    ownerPassword: nextPassword,
  } as Parameters<typeof doc.save>[0]);
  return new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
}
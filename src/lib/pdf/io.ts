import { PDFDocument, type PDFPage } from "pdf-lib";

export type LoadPdfOptions = {
  password?: string;
};

export async function loadPdfDocument(
  bytes: ArrayBuffer,
  options: LoadPdfOptions = {},
): Promise<PDFDocument> {
  try {
    return await PDFDocument.load(bytes, {
      password: options.password,
      updateMetadata: false,
    } as Parameters<typeof PDFDocument.load>[1]);
  } catch {
    throw new Error(
      options.password
        ? "Não foi possível abrir o PDF. Verifique a senha."
        : "Não foi possível abrir o PDF. O arquivo pode estar corrompido ou protegido por senha.",
    );
  }
}

export async function pdfToBytes(doc: PDFDocument): Promise<Uint8Array> {
  return doc.save({ useObjectStreams: true });
}

export async function pdfToBlob(doc: PDFDocument): Promise<Blob> {
  const bytes = await pdfToBytes(doc);
  return new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
}

export function pageSizeLabel(page: PDFPage): string {
  const { width, height } = page.getSize();
  return `${Math.round(width)}×${Math.round(height)} pt`;
}
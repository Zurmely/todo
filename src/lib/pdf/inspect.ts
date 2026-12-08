import { loadPdfDocument } from "./io";
import { readMetadata } from "./metadata";
import { openPdfJs } from "./render";

export type PdfStructureSummary = {
  pageCount: number;
  metadata: ReturnType<typeof readMetadata>;
  pdfVersion?: string;
  encrypted: boolean;
  approximateSizeBytes: number;
};

export async function summarizePdf(
  buffer: ArrayBuffer,
  password?: string,
): Promise<PdfStructureSummary> {
  const doc = await loadPdfDocument(buffer, { password });
  const js = await openPdfJs(buffer, password);
  return {
    pageCount: doc.getPageCount(),
    metadata: readMetadata(doc),
    pdfVersion: (js as { _pdfInfo?: { PDFFormatVersion?: string } })._pdfInfo?.PDFFormatVersion,
    encrypted: (js as { isEncrypted?: boolean }).isEncrypted ?? false,
    approximateSizeBytes: buffer.byteLength,
  };
}

export function analyzeSizeBreakdown(buffer: ArrayBuffer): {
  totalBytes: number;
  streamsEstimate: number;
} {
  const bytes = new Uint8Array(buffer);
  let streamCount = 0;
  const needle = [0x73, 0x74, 0x72, 0x65, 0x61, 0x6d]; // stream
  for (let i = 0; i < bytes.length - needle.length; i++) {
    if (needle.every((v, j) => bytes[i + j] === v)) streamCount++;
  }
  return {
    totalBytes: buffer.byteLength,
    streamsEstimate: streamCount,
  };
}
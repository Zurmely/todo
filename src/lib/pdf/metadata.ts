import type { PDFDocument } from "pdf-lib";

import { loadPdfDocument, pdfToBlob } from "./io";

export type PdfMetadata = {
  title: string;
  author: string;
  subject: string;
  keywords: string;
  creator: string;
  producer: string;
  creationDate?: string;
  modificationDate?: string;
};

function normalizeKeywords(value: string | string[] | undefined): string {
  if (!value) return "";
  return Array.isArray(value) ? value.join(", ") : value;
}

export function readMetadata(doc: PDFDocument): PdfMetadata {
  return {
    title: doc.getTitle() ?? "",
    author: doc.getAuthor() ?? "",
    subject: doc.getSubject() ?? "",
    keywords: normalizeKeywords(doc.getKeywords()),
    creator: doc.getCreator() ?? "",
    producer: doc.getProducer() ?? "",
    creationDate: doc.getCreationDate()?.toISOString(),
    modificationDate: doc.getModificationDate()?.toISOString(),
  };
}

export async function updateMetadata(
  buffer: ArrayBuffer,
  patch: Partial<PdfMetadata>,
  password?: string,
): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  if (patch.title !== undefined) doc.setTitle(patch.title);
  if (patch.author !== undefined) doc.setAuthor(patch.author);
  if (patch.subject !== undefined) doc.setSubject(patch.subject);
  if (patch.keywords !== undefined) {
    doc.setKeywords(
      patch.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean),
    );
  }
  if (patch.creator !== undefined) doc.setCreator(patch.creator);
  if (patch.producer !== undefined) doc.setProducer(patch.producer);
  return pdfToBlob(doc);
}

export async function stripMetadata(buffer: ArrayBuffer, password?: string): Promise<Blob> {
  const doc = await loadPdfDocument(buffer, { password });
  doc.setTitle("");
  doc.setAuthor("");
  doc.setSubject("");
  doc.setKeywords([]);
  doc.setCreator("");
  doc.setProducer("");
  return pdfToBlob(doc);
}
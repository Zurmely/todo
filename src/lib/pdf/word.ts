import mammoth from "mammoth";

import { textToPdfDocument } from "./create-from-text";

export async function wordToPdf(file: ArrayBuffer): Promise<Blob> {
  const result = await mammoth.extractRawText({ arrayBuffer: file });
  if (!result.value.trim()) {
    throw new Error("Não foi possível extrair texto do DOCX.");
  }
  return textToPdfDocument(result.value);
}
import { degrees, rgb, StandardFonts } from "pdf-lib";

import { loadPdfDocument, pdfToBlob } from "./io";

export async function addTextWatermark(
  buffer: ArrayBuffer,
  text: string,
  options: {
    opacity?: number;
    fontSize?: number;
    password?: string;
    allPages?: boolean;
  } = {},
): Promise<Blob> {
  if (!text.trim()) throw new Error("Informe o texto da marca d'água.");
  const doc = await loadPdfDocument(buffer, { password: options.password });
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontSize = options.fontSize ?? 48;
  const opacity = options.opacity ?? 0.2;

  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    page.drawText(text, {
      x: width / 2 - (text.length * fontSize) / 4,
      y: height / 2,
      size: fontSize,
      font,
      color: rgb(0.5, 0.5, 0.5),
      rotate: degrees(45),
      opacity,
    });
  }
  return pdfToBlob(doc);
}

export async function addDateWatermark(
  buffer: ArrayBuffer,
  password?: string,
): Promise<Blob> {
  const label = new Date().toLocaleDateString("pt-BR");
  return addTextWatermark(buffer, label, { fontSize: 14, opacity: 0.85, password });
}
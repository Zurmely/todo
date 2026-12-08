import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

import { PAGE_SIZE_PTS } from "./constants";
import { pdfToBlob } from "./io";

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function textToPdfDocument(text: string): Promise<Blob> {
  if (!text.trim()) throw new Error("Digite o texto para gerar o PDF.");
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const [pageW, pageH] = PAGE_SIZE_PTS.A4;
  const margin = 48;
  const fontSize = 12;
  const lineHeight = fontSize * 1.4;
  const maxChars = 85;

  let page = doc.addPage([pageW, pageH]);
  let y = pageH - margin;

  for (const line of wrapLines(text, maxChars)) {
    if (y < margin) {
      page = doc.addPage([pageW, pageH]);
      y = pageH - margin;
    }
    page.drawText(line, {
      x: margin,
      y,
      size: fontSize,
      font,
      color: rgb(0, 0, 0),
    });
    y -= lineHeight;
  }

  return pdfToBlob(doc);
}
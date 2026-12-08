import * as pdfjs from "pdfjs-dist";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export type PdfJsDoc = pdfjs.PDFDocumentProxy;

export async function openPdfJs(
  data: ArrayBuffer,
  password?: string,
): Promise<PdfJsDoc> {
  const task = pdfjs.getDocument({ data, password });
  return task.promise;
}

export async function renderPageToCanvas(
  doc: PdfJsDoc,
  pageNumber: number,
  canvas: HTMLCanvasElement,
  scale = 1.5,
): Promise<void> {
  const page = await doc.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas não disponível.");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await page.render({ canvasContext: context, viewport, canvas }).promise;
}

export async function extractText(doc: PdfJsDoc): Promise<string> {
  const parts: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const text = await page.getTextContent();
    const line = text.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ");
    parts.push(line);
  }
  return parts.join("\n\n");
}

export async function countWords(text: string): Promise<number> {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words.length;
}
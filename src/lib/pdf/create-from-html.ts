import { PDFDocument } from "pdf-lib";

import { PAGE_SIZE_PTS } from "./constants";
import { pdfToBlob } from "./io";
import { openPdfJs, renderPageToCanvas } from "./render";

/** Render HTML in an isolated iframe and rasterize to PDF (client-only). */
export async function htmlToPdf(html: string): Promise<Blob> {
  if (!html.trim()) throw new Error("Cole o HTML.");

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.left = "-10000px";
  iframe.style.width = "800px";
  iframe.style.height = "1200px";
  iframe.setAttribute("sandbox", "allow-same-origin");
  document.body.appendChild(iframe);

  try {
    const doc = iframe.contentDocument;
    if (!doc) throw new Error("Não foi possível renderizar o HTML.");
    doc.open();
    doc.write(
      `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"></head><body>${html}</body></html>`,
    );
    doc.close();

    await new Promise((r) => setTimeout(r, 100));

    const raster = await htmlElementToCanvas(doc.body);
    const out = await PDFDocument.create();
    const [pageW, pageH] = PAGE_SIZE_PTS.A4;
    const page = out.addPage([pageW, pageH]);
    const png = await out.embedPng(raster.bytes);
    const scale = Math.min(pageW / raster.width, pageH / raster.height);
    const w = raster.width * scale;
    const h = raster.height * scale;
    page.drawImage(png, {
      x: (pageW - w) / 2,
      y: pageH - h - 24,
      width: w,
      height: h,
    });
    return pdfToBlob(out);
  } finally {
    iframe.remove();
  }
}

async function htmlElementToCanvas(
  el: HTMLElement,
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const rect = el.getBoundingClientRect();
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(rect.width));
  canvas.height = Math.max(1, Math.ceil(rect.height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas indisponível.");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const data = new XMLSerializer().serializeToString(el);
  const img = new Image();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml">${data}</div></foreignObject></svg>`;
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();
  ctx.drawImage(img, 0, 0);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Falha ao rasterizar."))), "image/png");
  });
  return {
    bytes: new Uint8Array(await blob.arrayBuffer()),
    width: canvas.width,
    height: canvas.height,
  };
}

export async function pdfToHtmlText(buffer: ArrayBuffer, password?: string): Promise<string> {
  const doc = await openPdfJs(buffer, password);
  const parts: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    parts.push(`<section data-page="${i}"><pre>`);
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const text = content.items.map((item) => ("str" in item ? item.str : "")).join(" ");
    parts.push(escapeHtml(text));
    parts.push("</pre></section>");
  }
  return parts.join("\n");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
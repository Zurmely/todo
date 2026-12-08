/** Build a minimal one-page PDF containing a JPEG image (no npm deps). */

export async function canvasToJpegBytes(
  canvas: HTMLCanvasElement,
  quality = 0.9,
): Promise<Uint8Array> {
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("encode"))),
      "image/jpeg",
      quality,
    );
  });
  return new Uint8Array(await blob.arrayBuffer());
}

export function embedJpegInPdf(
  width: number,
  height: number,
  jpeg: Uint8Array,
  title = "imagem",
): Uint8Array {
  const enc = new TextEncoder();
  const objects: (string | Uint8Array)[] = [];

  const push = (s: string) => objects.push(s);
  push("%PDF-1.4\n");

  const catalog = "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n";
  const pages = "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n";
  const page = `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] /Resources << /XObject << /I0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`;
  const imageHead = `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`;
  const imageTail = "\nendstream\nendobj\n";
  const content = `5 0 obj\n<< /Length 39 >>\nstream\nq ${width} 0 0 ${height} 0 0 cm /I0 Do Q\nendstream\nendobj\n`;
  const info = `6 0 obj\n<< /Title (${title.replace(/[()\\]/g, "")}) >>\nendobj\n`;

  objects.push(catalog, pages, page, imageHead, jpeg, imageTail, content, info);

  let offset = 0;
  const xref: number[] = [];
  const bodyParts: Uint8Array[] = [];
  for (const part of objects) {
    xref.push(offset);
    const bytes = typeof part === "string" ? enc.encode(part) : part;
    bodyParts.push(bytes);
    offset += bytes.length;
  }

  let xrefStart = offset;
  let xrefStr = `xref\n0 ${xref.length + 1}\n0000000000 65535 f \n`;
  for (const off of xref) {
    xrefStr += `${String(off).padStart(10, "0")} 00000 n \n`;
  }
  xrefStr += `trailer\n<< /Size ${xref.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  const xrefBytes = enc.encode(xrefStr);

  const total = offset + xrefBytes.length;
  const out = new Uint8Array(total);
  let at = 0;
  for (const b of bodyParts) {
    out.set(b, at);
    at += b.length;
  }
  out.set(xrefBytes, at);
  return out;
}
/** Browser-only image decode/encode helpers. No network. */

export type ImageOutputFormat = "image/png" | "image/jpeg" | "image/webp";

export type ExportOptions = {
  type?: ImageOutputFormat;
  quality?: number;
  maxDimension?: number;
};

export class ImageClientError extends Error {
  constructor(
    message: string,
    readonly code: "decode-failed" | "encode-failed" | "empty",
  ) {
    super(message);
    this.name = "ImageClientError";
  }
}

export async function loadBitmap(file: File): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file);
  } catch {
    throw new ImageClientError(
      "Não foi possível abrir esta imagem.",
      "decode-failed",
    );
  }
}

export function bitmapToCanvas(bitmap: ImageBitmap): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new ImageClientError("Canvas indisponível.", "encode-failed");
  }
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close?.();
  return canvas;
}

export async function fileToCanvas(file: File): Promise<HTMLCanvasElement> {
  const bitmap = await loadBitmap(file);
  return bitmapToCanvas(bitmap);
}

export function fitDimensions(
  width: number,
  height: number,
  maxDimension: number,
): { width: number; height: number } {
  if (!maxDimension || maxDimension <= 0) return { width, height };
  const longest = Math.max(width, height);
  if (longest <= maxDimension) return { width, height };
  const scale = maxDimension / longest;
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export function resizeCanvas(
  source: HTMLCanvasElement,
  width: number,
  height: number,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new ImageClientError("Canvas indisponível.", "encode-failed");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export function cropCanvas(
  source: HTMLCanvasElement,
  x: number,
  y: number,
  width: number,
  height: number,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new ImageClientError("Canvas indisponível.", "encode-failed");
  ctx.drawImage(
    source,
    x,
    y,
    width,
    height,
    0,
    0,
    canvas.width,
    canvas.height,
  );
  return canvas;
}

export function rotateCanvas(
  source: HTMLCanvasElement,
  degrees: number,
): HTMLCanvasElement {
  const rad = (degrees * Math.PI) / 180;
  const sin = Math.abs(Math.sin(rad));
  const cos = Math.abs(Math.cos(rad));
  const w = source.width;
  const h = source.height;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * cos + h * sin);
  canvas.height = Math.round(w * sin + h * cos);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new ImageClientError("Canvas indisponível.", "encode-failed");
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(rad);
  ctx.drawImage(source, -w / 2, -h / 2);
  return canvas;
}

export function flipCanvas(
  source: HTMLCanvasElement,
  horizontal: boolean,
  vertical: boolean,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = source.width;
  canvas.height = source.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new ImageClientError("Canvas indisponível.", "encode-failed");
  ctx.translate(horizontal ? canvas.width : 0, vertical ? canvas.height : 0);
  ctx.scale(horizontal ? -1 : 1, vertical ? -1 : 1);
  ctx.drawImage(source, 0, 0);
  return canvas;
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  options: ExportOptions = {},
): Promise<Blob> {
  const type = options.type ?? "image/png";
  const quality =
    type === "image/png" ? undefined : clampQuality(options.quality ?? 0.92);
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(
            new ImageClientError("Falha ao gerar o arquivo.", "encode-failed"),
          );
          return;
        }
        resolve(blob);
      },
      type,
      quality,
    );
  });
}

export async function exportCanvas(
  canvas: HTMLCanvasElement,
  options: ExportOptions = {},
): Promise<Blob> {
  let work = canvas;
  if (options.maxDimension) {
    const { width, height } = fitDimensions(
      canvas.width,
      canvas.height,
      options.maxDimension,
    );
    if (width !== canvas.width || height !== canvas.height) {
      work = resizeCanvas(canvas, width, height);
    }
  }
  return canvasToBlob(work, options);
}

export async function fileToBlob(
  file: File,
  options: ExportOptions = {},
): Promise<Blob> {
  const canvas = await fileToCanvas(file);
  return exportCanvas(canvas, options);
}

export function extensionForMime(mime: ImageOutputFormat): string {
  switch (mime) {
    case "image/jpeg":
      return "jpg";
    case "image/webp":
      return "webp";
    default:
      return "png";
  }
}

export function outputName(
  originalName: string,
  mime: ImageOutputFormat,
): string {
  const base = originalName.replace(/\.[^.]+$/, "") || "imagem";
  return `${base}.${extensionForMime(mime)}`;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read-failed"));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

function clampQuality(q: number): number {
  return Math.min(1, Math.max(0.05, q));
}
const EXT_TO_MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  pdf: "application/pdf",
  zip: "application/zip",
  json: "application/json",
  csv: "text/csv",
  txt: "text/plain",
  html: "text/html",
  css: "text/css",
  js: "text/javascript",
  mp4: "video/mp4",
  mp3: "audio/mpeg",
  wav: "audio/wav",
  wasm: "application/wasm",
};

const MIME_TO_EXT: Record<string, string[]> = Object.entries(EXT_TO_MIME).reduce(
  (acc, [ext, mime]) => {
    acc[mime] ??= [];
    if (!acc[mime]!.includes(ext)) acc[mime]!.push(ext);
    return acc;
  },
  {} as Record<string, string[]>,
);

export function mimeFromExtension(ext: string): string | undefined {
  return EXT_TO_MIME[ext.toLowerCase().replace(/^\./, "")];
}

export function extensionsFromMime(mime: string): string[] {
  return MIME_TO_EXT[mime.toLowerCase()] ?? [];
}
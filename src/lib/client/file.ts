export const DEFAULT_MAX_BYTES = 50 * 1024 * 1024;

export type FileClientErrorCode = "too-large" | "invalid-type" | "read-failed";

export class FileClientError extends Error {
  readonly code: FileClientErrorCode;

  constructor(code: FileClientErrorCode, message: string) {
    super(message);
    this.name = "FileClientError";
    this.code = code;
  }
}

function readFile<T extends string | ArrayBuffer>(
  file: Blob,
  method: "readAsArrayBuffer" | "readAsText" | "readAsDataURL",
): Promise<T> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => {
      reject(new FileClientError("read-failed", "Não foi possível ler o arquivo."));
    };
    reader.onload = () => {
      resolve(reader.result as T);
    };
    reader[method](file);
  });
}

export function readAsArrayBuffer(file: Blob): Promise<ArrayBuffer> {
  return readFile<ArrayBuffer>(file, "readAsArrayBuffer");
}

export function readAsText(file: Blob): Promise<string> {
  return readFile<string>(file, "readAsText");
}

export function readAsDataURL(file: Blob): Promise<string> {
  return readFile<string>(file, "readAsDataURL");
}

export function assertFileSize(file: Blob, maxBytes = DEFAULT_MAX_BYTES): void {
  if (file.size > maxBytes) {
    throw new FileClientError(
      "too-large",
      "Arquivo grande demais para processar neste navegador.",
    );
  }
}

function startsWith(bytes: Uint8Array, signature: number[]): boolean {
  if (bytes.length < signature.length) return false;
  return signature.every((value, index) => bytes[index] === value);
}

function ascii(bytes: Uint8Array, start: number, length: number): string {
  return String.fromCharCode(...bytes.slice(start, start + length));
}

/** MIME from magic bytes, never from a server. */
export function sniffMime(bytes: Uint8Array): string | undefined {
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return "image/png";
  }
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return "image/jpeg";
  if (startsWith(bytes, [0x47, 0x49, 0x46, 0x38])) return "image/gif";
  if (
    ascii(bytes, 0, 4) === "RIFF" &&
    ascii(bytes, 8, 4) === "WEBP"
  ) {
    return "image/webp";
  }
  if (ascii(bytes, 0, 4) === "%PDF") return "application/pdf";
  if (startsWith(bytes, [0x50, 0x4b, 0x03, 0x04]) || startsWith(bytes, [0x50, 0x4b, 0x05, 0x06])) {
    return "application/zip";
  }
  if (ascii(bytes, 4, 4) === "ftyp") return "video/mp4";
  if (startsWith(bytes, [0x1a, 0x45, 0xdf, 0xa3])) return "video/webm";
  return undefined;
}

export async function sniffFile(file: Blob): Promise<string | undefined> {
  const buffer = await file.slice(0, 16).arrayBuffer();
  return sniffMime(new Uint8Array(buffer));
}

export function matchesAccept(file: File, accept?: string, sniffed?: string): boolean {
  if (!accept || accept === "*" || accept === "*/*") return true;
  const type = sniffed ?? file.type;
  const name = file.name.toLowerCase();
  return accept.split(",").some((raw) => {
    const token = raw.trim().toLowerCase();
    if (!token) return false;
    if (token.startsWith(".")) return name.endsWith(token);
    if (token.endsWith("/*")) return type.startsWith(token.slice(0, -1));
    return type === token;
  });
}

export function categoryHintFromMime(mime: string | undefined): string {
  if (!mime) return "/arquivos";
  if (mime.startsWith("image/")) return "/imagens";
  if (mime === "application/pdf") return "/pdf";
  if (mime.startsWith("video/") || mime.startsWith("audio/")) return "/midia";
  return "/arquivos";
}

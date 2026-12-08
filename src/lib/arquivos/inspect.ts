import { sniffMime } from "@/lib/client/file";

export type FileInspection = {
  name: string;
  size: number;
  lastModified: number;
  browserMime: string;
  sniffedMime?: string;
  extension: string;
  hexPreview: string;
  hexLines: string[];
  signatureLabel?: string;
};

const SIGNATURES: { label: string; match: (b: Uint8Array) => boolean }[] = [
  {
    label: "PNG",
    match: (b) =>
      b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47,
  },
  { label: "JPEG", match: (b) => b[0] === 0xff && b[1] === 0xd8 },
  { label: "GIF", match: (b) => b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 },
  { label: "PDF", match: (b) => b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 },
  { label: "ZIP", match: (b) => b[0] === 0x50 && b[1] === 0x4b },
];

export async function inspectFile(file: File, previewBytes = 256): Promise<FileInspection> {
  const buffer = await file.slice(0, previewBytes).arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const sniffedMime = sniffMime(bytes);
  const hexLines: string[] = [];
  for (let i = 0; i < bytes.length; i += 16) {
    const chunk = bytes.slice(i, i + 16);
    const hex = [...chunk].map((b) => b.toString(16).padStart(2, "0")).join(" ");
    const ascii = [...chunk]
      .map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : "."))
      .join("");
    hexLines.push(
      `${i.toString(16).padStart(8, "0")}  ${hex.padEnd(16 * 3 - 1, " ")}  ${ascii}`,
    );
  }
  const signatureLabel = SIGNATURES.find((s) => s.match(bytes))?.label;
  const ext = file.name.includes(".") ? file.name.split(".").pop()!.toLowerCase() : "";
  return {
    name: file.name,
    size: file.size,
    lastModified: file.lastModified,
    browserMime: file.type || "(desconhecido)",
    sniffedMime,
    extension: ext,
    hexPreview: hexLines.join("\n"),
    hexLines,
    signatureLabel,
  };
}

export function formatBytes(size: number): string {
  if (size < 1024) return `${size} B`;
  if (size < 1024 ** 2) return `${(size / 1024).toFixed(1)} KB`;
  if (size < 1024 ** 3) return `${(size / 1024 ** 2).toFixed(1)} MB`;
  return `${(size / 1024 ** 3).toFixed(2)} GB`;
}
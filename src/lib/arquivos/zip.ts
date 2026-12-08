export type ZipEntry = {
  name: string;
  size: number;
  compressedSize: number;
  offset: number;
};

export async function listZipEntries(buffer: ArrayBuffer): Promise<ZipEntry[]> {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  const entries: ZipEntry[] = [];
  let offset = 0;
  while (offset + 30 <= bytes.length) {
    const sig = view.getUint32(offset, true);
    if (sig !== 0x04034b50) break;
    const compressedSize = view.getUint32(offset + 18, true);
    const uncompressedSize = view.getUint32(offset + 22, true);
    const nameLen = view.getUint16(offset + 26, true);
    const extraLen = view.getUint16(offset + 28, true);
    const nameBytes = bytes.slice(offset + 30, offset + 30 + nameLen);
    const name = new TextDecoder().decode(nameBytes);
    entries.push({
      name,
      size: uncompressedSize,
      compressedSize,
      offset: offset + 30 + nameLen + extraLen,
    });
    offset += 30 + nameLen + extraLen + compressedSize;
  }
  return entries;
}

export async function extractZipEntry(
  buffer: ArrayBuffer,
  entry: ZipEntry,
): Promise<Uint8Array> {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  let pos = entry.offset - 30;
  while (pos >= 0) {
    const sig = view.getUint32(pos, true);
    if (sig === 0x04034b50) break;
    pos--;
  }
  if (pos < 0) throw new Error("Cabeçalho ZIP não encontrado.");
  const method = view.getUint16(pos + 8, true);
  const nameLen = view.getUint16(pos + 26, true);
  const extraLen = view.getUint16(pos + 28, true);
  const dataStart = pos + 30 + nameLen + extraLen;
  const compressed = bytes.slice(dataStart, dataStart + entry.compressedSize);
  if (method === 0) return compressed;
  if (method === 8 && typeof DecompressionStream !== "undefined") {
    const ds = new DecompressionStream("deflate-raw");
    const stream = new Blob([compressed]).stream().pipeThrough(ds);
    const out = await new Response(stream).arrayBuffer();
    return new Uint8Array(out);
  }
  throw new Error("Método de compressão não suportado neste navegador.");
}
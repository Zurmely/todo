/** Minimal GIF89a encoder for short animations (browser only). */

function lzwEncode(indices: number[], minCodeSize: number): Uint8Array {
  const clear = 1 << minCodeSize;
  const end = clear + 1;
  let codeSize = minCodeSize + 1;
  let nextCode = end + 1;
  const dict = new Map<string, number>();
  for (let i = 0; i < clear; i++) dict.set(String(i), i);
  dict.set(String(clear), clear);
  dict.set(String(end), end);

  const output: number[] = [];
  let bitBuffer = 0;
  let bitCount = 0;

  const emit = (code: number) => {
    bitBuffer |= code << bitCount;
    bitCount += codeSize;
    while (bitCount >= 8) {
      output.push(bitBuffer & 0xff);
      bitBuffer >>= 8;
      bitCount -= 8;
    }
  };

  emit(clear);
  let current = String(indices[0]!);
  for (let i = 1; i < indices.length; i++) {
    const next = String(indices[i]);
    const combined = current + "," + next;
    if (dict.has(combined)) {
      current = combined;
    } else {
      emit(dict.get(current)!);
      dict.set(combined, nextCode++);
      if (nextCode === 1 << codeSize && codeSize < 12) codeSize++;
      current = next;
    }
  }
  emit(dict.get(current)!);
  emit(end);
  if (bitCount > 0) output.push(bitBuffer & 0xff);
  return new Uint8Array(output);
}

export type GifFrame = {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
  delayCs: number;
};

export function encodeGif(frames: GifFrame[]): Blob {
  if (frames.length === 0) throw new Error("empty");
  const w = frames[0]!.width;
  const h = frames[0]!.height;
  const parts: number[] = [];
  const pushStr = (s: string) => {
    for (let i = 0; i < s.length; i++) parts.push(s.charCodeAt(i));
  };
  pushStr("GIF89a");
  parts.push(w & 0xff, (w >> 8) & 0xff, h & 0xff, (h >> 8) & 0xff);
  parts.push(0xf7, 0, 0);
  const palette = new Uint8Array(256 * 3);
  for (let i = 0; i < 256; i++) {
    palette[i * 3] = i;
    palette[i * 3 + 1] = i;
    palette[i * 3 + 2] = i;
  }
  parts.push(...palette);

  for (const frame of frames) {
    parts.push(0x21, 0xf9, 0x04, 0, frame.delayCs & 0xff, (frame.delayCs >> 8) & 0xff, 0, 0);
    parts.push(0x2c, 0, 0, 0, 0, w & 0xff, (w >> 8) & 0xff, h & 0xff, (h >> 8) & 0xff, 0);
    const indices: number[] = [];
    for (let i = 0; i < frame.rgba.length; i += 4) {
      const gray = Math.round(
        0.299 * frame.rgba[i]! + 0.587 * frame.rgba[i + 1]! + 0.114 * frame.rgba[i + 2]!,
      );
      indices.push(gray);
    }
    const minCodeSize = 8;
    parts.push(minCodeSize);
    const packed = lzwEncode(indices, minCodeSize);
    let offset = 0;
    while (offset < packed.length) {
      const size = Math.min(255, packed.length - offset);
      parts.push(size);
      for (let j = 0; j < size; j++) parts.push(packed[offset + j]!);
      offset += size;
    }
    parts.push(0);
  }
  parts.push(0x3b);
  return new Blob([new Uint8Array(parts)], { type: "image/gif" });
}
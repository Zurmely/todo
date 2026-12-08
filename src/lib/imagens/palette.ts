/** Extract dominant colors from RGBA samples (browser-only helper). */

export type PaletteColor = { hex: string; weight: number };

function toHex(r: number, g: number, b: number): string {
  const h = (n: number) => n.toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

/** Quantize channels to reduce noise before counting. */
function bucket(v: number, bits = 5): number {
  const shift = 8 - bits;
  return (v >> shift) << shift;
}

export function extractPalette(
  data: Uint8ClampedArray,
  maxColors = 8,
): PaletteColor[] {
  const counts = new Map<string, number>();
  let total = 0;
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3]!;
    if (a < 128) continue;
    const r = bucket(data[i]!);
    const g = bucket(data[i + 1]!);
    const b = bucket(data[i + 2]!);
    const hex = toHex(r, g, b);
    counts.set(hex, (counts.get(hex) ?? 0) + 1);
    total += 1;
  }
  if (total === 0) return [];
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxColors)
    .map(([hex, count]) => ({ hex, weight: count / total }));
}
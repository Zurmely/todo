/**
 * Byte-mode QR encoder (ECC M) for PIX BR Code payloads.
 * ISO/IEC 18004, versions 1–20. No network, no third-party QR service.
 */

const ECC_M = 0b00;

/** [ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data] for ECC M, versions 1–20. */
const ECC_M_BLOCKS: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [10, 1, 16, 0, 0],
  [16, 1, 28, 0, 0],
  [26, 1, 44, 0, 0],
  [18, 2, 32, 0, 0],
  [24, 2, 43, 0, 0],
  [16, 4, 27, 0, 0],
  [18, 4, 31, 0, 0],
  [22, 2, 38, 2, 39],
  [22, 3, 36, 2, 37],
  [26, 4, 43, 1, 44],
  [30, 1, 50, 4, 51],
  [22, 6, 36, 2, 37],
  [22, 8, 37, 1, 38],
  [24, 4, 40, 5, 41],
  [24, 5, 41, 5, 42],
  [28, 7, 45, 3, 46],
  [28, 10, 46, 1, 47],
  [26, 9, 43, 4, 44],
  [26, 3, 44, 11, 45],
  [26, 3, 41, 13, 42],
];

const ALIGNMENT: ReadonlyArray<readonly number[]> = [
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50],
  [6, 30, 54],
  [6, 32, 58],
  [6, 34, 62],
  [6, 26, 46, 66],
  [6, 26, 48, 70],
  [6, 26, 50, 74],
  [6, 30, 54, 78],
  [6, 30, 56, 82],
  [6, 30, 58, 86],
  [6, 34, 62, 90],
];

const REMAINDER_BITS = [
  0, 7, 7, 7, 7, 7, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 3, 3, 3,
];

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);

(function initGf() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return EXP[LOG[a] + LOG[b]];
}

function rsGenerator(ecCount: number): Uint8Array {
  const poly = new Uint8Array(ecCount + 1);
  poly[0] = 1;
  for (let i = 0; i < ecCount; i++) {
    for (let j = i; j >= 0; j--) {
      poly[j + 1] ^= gfMul(poly[j], EXP[i]);
    }
  }
  return poly;
}

function rsEncode(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGenerator(ecCount);
  const ec = new Uint8Array(ecCount);
  for (const byte of data) {
    const factor = byte ^ ec[0];
    ec.copyWithin(0, 1);
    ec[ecCount - 1] = 0;
    if (factor === 0) continue;
    for (let i = 0; i < ecCount; i++) {
      ec[i] ^= gfMul(gen[i + 1], factor);
    }
  }
  return ec;
}

function versionSize(version: number): number {
  return 21 + 4 * (version - 1);
}

function charCountBits(version: number): number {
  return version <= 9 ? 8 : 16;
}

function chooseVersion(dataLen: number): number {
  for (let v = 1; v <= 20; v++) {
    const [, g1, g1Data, g2, g2Data] = ECC_M_BLOCKS[v - 1];
    const capacity = g1 * g1Data + g2 * g2Data;
    const bits = 4 + charCountBits(v) + dataLen * 8 + 4;
    const bytesNeeded = Math.ceil(bits / 8);
    if (bytesNeeded <= capacity) return v;
  }
  throw new Error("Payload PIX grande demais para QR (versão 20).");
}

function pushBits(bits: number[], value: number, count: number) {
  for (let i = count - 1; i >= 0; i--) bits.push((value >>> i) & 1);
}

function bitsToBytes(bits: number[]): Uint8Array {
  const out = new Uint8Array(Math.ceil(bits.length / 8));
  for (let i = 0; i < bits.length; i++) {
    if (bits[i]) out[i >> 3] |= 0x80 >> (i & 7);
  }
  return out;
}

function buildDataCodewords(bytes: Uint8Array, version: number): Uint8Array {
  const [, g1, g1Data, g2, g2Data] = ECC_M_BLOCKS[version - 1];
  const capacity = g1 * g1Data + g2 * g2Data;
  const bits: number[] = [];
  pushBits(bits, 0b0100, 4);
  pushBits(bits, bytes.length, charCountBits(version));
  for (const b of bytes) pushBits(bits, b, 8);
  const totalBits = capacity * 8;
  const terminator = Math.min(4, totalBits - bits.length);
  for (let i = 0; i < terminator; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const padBytes = [0b11101100, 0b00010001];
  let pad = 0;
  while (bits.length < totalBits) {
    pushBits(bits, padBytes[pad % 2], 8);
    pad++;
  }
  return bitsToBytes(bits.slice(0, totalBits));
}

function interleave(data: Uint8Array, version: number): number[] {
  const [ecPer, g1, g1Data, g2, g2Data] = ECC_M_BLOCKS[version - 1];
  const blocks: { data: Uint8Array; ec: Uint8Array }[] = [];
  let offset = 0;
  for (let i = 0; i < g1; i++) {
    const slice = data.slice(offset, offset + g1Data);
    offset += g1Data;
    blocks.push({ data: slice, ec: rsEncode(slice, ecPer) });
  }
  for (let i = 0; i < g2; i++) {
    const slice = data.slice(offset, offset + g2Data);
    offset += g2Data;
    blocks.push({ data: slice, ec: rsEncode(slice, ecPer) });
  }
  const maxData = Math.max(g1Data, g2Data);
  const out: number[] = [];
  for (let i = 0; i < maxData; i++) {
    for (const block of blocks) {
      if (i < block.data.length) out.push(block.data[i]!);
    }
  }
  for (let i = 0; i < ecPer; i++) {
    for (const block of blocks) out.push(block.ec[i]!);
  }
  return out;
}

type Module = 0 | 1 | null;

function placeFinder(grid: Module[][], reserved: boolean[][], x: number, y: number) {
  const size = grid.length;
  for (let dy = -1; dy <= 7; dy++) {
    for (let dx = -1; dx <= 7; dx++) {
      const xx = x + dx;
      const yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= size || yy >= size) continue;
      const inPattern = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6;
      let dark = false;
      if (inPattern) {
        dark =
          dx === 0 ||
          dx === 6 ||
          dy === 0 ||
          dy === 6 ||
          (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
      }
      grid[yy]![xx] = dark ? 1 : 0;
      reserved[yy]![xx] = true;
    }
  }
}

function placeAlignment(grid: Module[][], reserved: boolean[][], cx: number, cy: number) {
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      const dark = Math.max(Math.abs(dx), Math.abs(dy)) !== 1;
      const xx = cx + dx;
      const yy = cy + dy;
      grid[yy]![xx] = dark ? 1 : 0;
      reserved[yy]![xx] = true;
    }
  }
}

function maskColor(mask: number, x: number, y: number, bit: number): number {
  let invert = false;
  switch (mask) {
    case 0:
      invert = (x + y) % 2 === 0;
      break;
    case 1:
      invert = y % 2 === 0;
      break;
    case 2:
      invert = x % 3 === 0;
      break;
    case 3:
      invert = (x + y) % 3 === 0;
      break;
    case 4:
      invert = (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0;
      break;
    case 5:
      invert = ((x * y) % 2) + ((x * y) % 3) === 0;
      break;
    case 6:
      invert = (((x * y) % 2) + ((x * y) % 3)) % 2 === 0;
      break;
    case 7:
      invert = (((x + y) % 2) + ((x * y) % 3)) % 2 === 0;
      break;
    default:
      invert = false;
  }
  return invert ? bit ^ 1 : bit;
}

function bchFormat(data5: number): number {
  let d = data5 << 10;
  for (let i = 14; i >= 10; i--) {
    if ((d >>> i) & 1) d ^= 0x537 << (i - 10);
  }
  return ((data5 << 10) | (d & 0x3ff)) ^ 0x5412;
}

function bchVersion(version: number): number {
  let d = version << 12;
  for (let i = 17; i >= 12; i--) {
    if ((d >>> i) & 1) d ^= 0x1f25 << (i - 12);
  }
  return (version << 12) | (d & 0xfff);
}

function placeFormat(grid: Module[][], format: number) {
  const n = grid.length;
  for (let i = 0; i < 15; i++) {
    const bit = ((format >>> i) & 1) as 0 | 1;
    // copy around top-left finder
    if (i < 6) grid[i]![8] = bit;
    else if (i < 8) grid[i + 1]![8] = bit;
    else grid[n - 15 + i]![8] = bit;

    if (i < 8) grid[8]![n - 1 - i] = bit;
    else if (i < 9) grid[8]![15 - i] = bit;
    else grid[8]![14 - i] = bit;
  }
  grid[n - 8]![8] = 1; // dark module
}

function placeVersion(grid: Module[][], version: number) {
  if (version < 7) return;
  const bits = bchVersion(version);
  const n = grid.length;
  for (let i = 0; i < 18; i++) {
    const bit = ((bits >>> i) & 1) as 0 | 1;
    const row = Math.floor(i / 3);
    const col = i % 3;
    grid[row]![n - 11 + col] = bit;
    grid[n - 11 + col]![row] = bit;
  }
}

function penalty(grid: Module[][]): number {
  const n = grid.length;
  let score = 0;
  for (let y = 0; y < n; y++) {
    let run = 1;
    for (let x = 1; x <= n; x++) {
      if (x < n && grid[y]![x] === grid[y]![x - 1]) run++;
      else {
        if (run >= 5) score += 3 + (run - 5);
        run = 1;
      }
    }
  }
  for (let x = 0; x < n; x++) {
    let run = 1;
    for (let y = 1; y <= n; y++) {
      if (y < n && grid[y]![x] === grid[y - 1]![x]) run++;
      else {
        if (run >= 5) score += 3 + (run - 5);
        run = 1;
      }
    }
  }
  for (let y = 0; y < n - 1; y++) {
    for (let x = 0; x < n - 1; x++) {
      const v = grid[y]![x];
      if (
        v === grid[y]![x + 1] &&
        v === grid[y + 1]![x] &&
        v === grid[y + 1]![x + 1]
      ) {
        score += 3;
      }
    }
  }
  const finder = [1, 0, 1, 1, 1, 0, 1];
  const hasFinder = (line: Module[], start: number) => {
    for (let i = 0; i < 7; i++) if (line[start + i] !== finder[i]) return false;
    return true;
  };
  const runPenalty = (line: Module[]) => {
    for (let i = 0; i <= n - 7; i++) {
      if (!hasFinder(line, i)) continue;
      const left = i >= 4 && line.slice(i - 4, i).every((m) => m === 0);
      const right = i + 11 <= n && line.slice(i + 7, i + 11).every((m) => m === 0);
      if (left || right) score += 40;
    }
  };
  for (let y = 0; y < n; y++) runPenalty(grid[y]!);
  for (let x = 0; x < n; x++) {
    const col: Module[] = [];
    for (let y = 0; y < n; y++) col.push(grid[y]![x]!);
    runPenalty(col);
  }
  let dark = 0;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) if (grid[y]![x]) dark++;
  }
  const percent = (dark * 100) / (n * n);
  score += Math.floor(Math.abs(percent - 50) / 5) * 10;
  return score;
}

function placeData(
  reserved: boolean[][],
  codewords: number[],
  version: number,
): Module[][] {
  const n = versionSize(version);
  const grid: Module[][] = Array.from({ length: n }, () => Array<Module>(n).fill(null));
  placeFinder(grid, reserved, 0, 0);
  placeFinder(grid, reserved, n - 7, 0);
  placeFinder(grid, reserved, 0, n - 7);

  const overlapsFinder = (cx: number, cy: number) =>
    (cx <= 7 && cy <= 7) || (cx >= n - 8 && cy <= 7) || (cx <= 7 && cy >= n - 8);

  const aligns = ALIGNMENT[version - 1] ?? [];
  for (const cy of aligns) {
    for (const cx of aligns) {
      if (overlapsFinder(cx, cy)) continue;
      placeAlignment(grid, reserved, cx, cy);
    }
  }

  for (let i = 0; i < n; i++) {
    if (!reserved[6]![i]) {
      grid[6]![i] = (i % 2 === 0 ? 1 : 0) as 0 | 1;
      reserved[6]![i] = true;
    }
    if (!reserved[i]![6]) {
      grid[i]![6] = (i % 2 === 0 ? 1 : 0) as 0 | 1;
      reserved[i]![6] = true;
    }
  }

  // reserve format / version / dark module
  for (let i = 0; i < 9; i++) {
    reserved[8]![i] = true;
    reserved[i]![8] = true;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8]![n - 1 - i] = true;
    reserved[n - 1 - i]![8] = true;
  }
  reserved[n - 8]![8] = true;
  if (version >= 7) {
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 3; j++) {
        reserved[i]![n - 11 + j] = true;
        reserved[n - 11 + j]![i] = true;
      }
    }
  }

  const remainder = REMAINDER_BITS[version - 1] ?? 0;
  const bits: number[] = [];
  for (const cw of codewords) {
    for (let i = 7; i >= 0; i--) bits.push((cw >>> i) & 1);
  }
  for (let i = 0; i < remainder; i++) bits.push(0);

  let bitIndex = 0;
  let upward = true;
  for (let x = n - 1; x > 0; x -= 2) {
    if (x === 6) x--;
    for (let i = 0; i < n; i++) {
      const y = upward ? n - 1 - i : i;
      for (const dx of [0, -1]) {
        const xx = x + dx;
        if (reserved[y]![xx]) continue;
        const bit = bits[bitIndex] ?? 0;
        grid[y]![xx] = bit as 0 | 1;
        bitIndex++;
      }
    }
    upward = !upward;
  }
  return grid;
}

function applyMask(grid: Module[][], reserved: boolean[][], mask: number): Module[][] {
  const n = grid.length;
  const out: Module[][] = grid.map((row) => row.slice());
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (reserved[y]![x]) continue;
      out[y]![x] = maskColor(mask, x, y, out[y]![x] ?? 0) as 0 | 1;
    }
  }
  return out;
}

export function payloadToQrMatrix(payload: string): boolean[][] {
  const bytes = new TextEncoder().encode(payload);
  const version = chooseVersion(bytes.length);
  const data = buildDataCodewords(bytes, version);
  const interleaved = interleave(data, version);
  const n = versionSize(version);
  const reserved = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const raw = placeData(reserved, interleaved, version);

  let best: Module[][] | null = null;
  let bestScore = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    const masked = applyMask(raw, reserved, mask);
    const format = bchFormat((ECC_M << 3) | mask);
    placeFormat(masked, format);
    placeVersion(masked, version);
    const score = penalty(masked);
    if (score < bestScore) {
      bestScore = score;
      best = masked;
    }
  }
  const chosen = best!;
  return chosen.map((row) => row.map((cell) => cell === 1));
}

export function matrixToSvg(
  matrix: boolean[][],
  options: { moduleSize?: number; margin?: number } = {},
): string {
  const moduleSize = options.moduleSize ?? 4;
  const margin = options.margin ?? 4;
  const n = matrix.length;
  const dim = (n + margin * 2) * moduleSize;
  const parts: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${dim}" height="${dim}" shape-rendering="crispEdges">`,
    `<rect width="${dim}" height="${dim}" fill="#fff"/>`,
  ];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!matrix[y]![x]) continue;
      const xx = (x + margin) * moduleSize;
      const yy = (y + margin) * moduleSize;
      parts.push(`<rect x="${xx}" y="${yy}" width="${moduleSize}" height="${moduleSize}" fill="#000"/>`);
    }
  }
  parts.push("</svg>");
  return parts.join("");
}

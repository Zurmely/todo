export type DiffLine = { type: "same" | "add" | "remove"; text: string };

/** Simple line-by-line diff (not Myers). */
export function lineDiff(a: string, b: string): DiffLine[] {
  const aLines = a.split("\n");
  const bLines = b.split("\n");
  const out: DiffLine[] = [];
  const max = Math.max(aLines.length, bLines.length);
  for (let i = 0; i < max; i++) {
    const left = aLines[i];
    const right = bLines[i];
    if (left === right) {
      if (left !== undefined) out.push({ type: "same", text: left });
    } else {
      if (left !== undefined) out.push({ type: "remove", text: left });
      if (right !== undefined) out.push({ type: "add", text: right });
    }
  }
  return out;
}
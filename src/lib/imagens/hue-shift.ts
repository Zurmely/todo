/** Shift hue on canvas image data (degrees). */

export function shiftHueOnImageData(data: ImageData, degrees: number): void {
  const d = data.data;
  const shift = degrees / 360;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i]! / 255;
    const g = d[i + 1]! / 255;
    const b = d[i + 2]! / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    const l = (max + min) / 2;
    const delta = max - min;
    if (delta !== 0) {
      if (max === r) h = ((g - b) / delta) % 6;
      else if (max === g) h = (b - r) / delta + 2;
      else h = (r - g) / delta + 4;
      h /= 6;
    }
    const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
    h = (h + shift + 1) % 1;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h * 6) % 2) - 1));
    const m = l - c / 2;
    let r1 = 0;
    let g1 = 0;
    let b1 = 0;
    const segment = h * 6;
    if (segment < 1) {
      r1 = c;
      g1 = x;
    } else if (segment < 2) {
      r1 = x;
      g1 = c;
    } else if (segment < 3) {
      g1 = c;
      b1 = x;
    } else if (segment < 4) {
      g1 = x;
      b1 = c;
    } else if (segment < 5) {
      r1 = x;
      b1 = c;
    } else {
      r1 = c;
      b1 = x;
    }
    d[i] = Math.round((r1 + m) * 255);
    d[i + 1] = Math.round((g1 + m) * 255);
    d[i + 2] = Math.round((b1 + m) * 255);
  }
}
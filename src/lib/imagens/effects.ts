/** Pure canvas pixel effects (browser only). */

export type EffectId =
  | "grayscale"
  | "sepia"
  | "invert"
  | "blur"
  | "sharpen"
  | "solarize"
  | "emboss"
  | "posterize"
  | "threshold"
  | "vignette"
  | "film-grain"
  | "colorize"
  | "duotone"
  | "pixelate"
  | "sketch"
  | "halftone"
  | "edge"
  | "gamma";

export type EffectParams = {
  amount?: number;
  color?: string;
  color2?: string;
  levels?: number;
  threshold?: number;
  gamma?: number;
  blockSize?: number;
};

function getImageData(canvas: HTMLCanvasElement): ImageData {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no-ctx");
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

function putImageData(canvas: HTMLCanvasElement, data: ImageData): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no-ctx");
  ctx.putImageData(data, 0, 0);
}

function clamp255(v: number): number {
  return Math.min(255, Math.max(0, Math.round(v)));
}

function parseHex(hex: string): [number, number, number] {
  const normalized = hex.replace("#", "").trim();
  if (normalized.length === 3) {
    const r = parseInt(normalized[0]! + normalized[0], 16);
    const g = parseInt(normalized[1]! + normalized[1], 16);
    const b = parseInt(normalized[2]! + normalized[2], 16);
    return [r, g, b];
  }
  if (normalized.length >= 6) {
    return [
      parseInt(normalized.slice(0, 2), 16),
      parseInt(normalized.slice(2, 4), 16),
      parseInt(normalized.slice(4, 6), 16),
    ];
  }
  return [0, 0, 0];
}

export function applyEffect(
  canvas: HTMLCanvasElement,
  effect: EffectId,
  params: EffectParams = {},
): HTMLCanvasElement {
  const copy = document.createElement("canvas");
  copy.width = canvas.width;
  copy.height = canvas.height;
  const cctx = copy.getContext("2d");
  if (!cctx) return canvas;
  cctx.drawImage(canvas, 0, 0);

  switch (effect) {
    case "blur": {
      const amount = params.amount ?? 4;
      cctx.filter = `blur(${amount}px)`;
      cctx.drawImage(canvas, 0, 0);
      cctx.filter = "none";
      return copy;
    }
    case "grayscale":
    case "sepia":
    case "invert":
    case "solarize":
    case "posterize":
    case "threshold":
    case "colorize":
    case "gamma":
    case "film-grain": {
      const data = getImageData(copy);
      const d = data.data;
      const levels = params.levels ?? 4;
      const th = params.threshold ?? 128;
      const gamma = params.gamma ?? 1.2;
      const tint = parseHex(params.color ?? "#3b82f6");
      for (let i = 0; i < d.length; i += 4) {
        let r = d[i]!;
        let g = d[i + 1]!;
        let b = d[i + 2]!;
        if (effect === "grayscale") {
          const gray = 0.299 * r + 0.587 * g + 0.114 * b;
          r = g = b = gray;
        } else if (effect === "sepia") {
          const nr = 0.393 * r + 0.769 * g + 0.189 * b;
          const ng = 0.349 * r + 0.686 * g + 0.168 * b;
          const nb = 0.272 * r + 0.534 * g + 0.131 * b;
          r = nr;
          g = ng;
          b = nb;
        } else if (effect === "invert") {
          r = 255 - r;
          g = 255 - g;
          b = 255 - b;
        } else if (effect === "solarize") {
          r = r > 128 ? 255 - r : r;
          g = g > 128 ? 255 - g : g;
          b = b > 128 ? 255 - b : b;
        } else if (effect === "posterize") {
          const step = 255 / Math.max(2, levels);
          r = Math.round(r / step) * step;
          g = Math.round(g / step) * step;
          b = Math.round(b / step) * step;
        } else if (effect === "threshold") {
          const gray = 0.299 * r + 0.587 * g + 0.114 * b;
          const v = gray >= th ? 255 : 0;
          r = g = b = v;
        } else if (effect === "colorize") {
          const gray = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          r = tint[0] * gray;
          g = tint[1] * gray;
          b = tint[2] * gray;
        } else if (effect === "gamma") {
          const inv = 1 / Math.max(0.1, gamma);
          r = 255 * (r / 255) ** inv;
          g = 255 * (g / 255) ** inv;
          b = 255 * (b / 255) ** inv;
        } else if (effect === "film-grain") {
          const noise = (Math.random() - 0.5) * (params.amount ?? 30);
          r += noise;
          g += noise;
          b += noise;
        }
        d[i] = clamp255(r);
        d[i + 1] = clamp255(g);
        d[i + 2] = clamp255(b);
      }
      putImageData(copy, data);
      return copy;
    }
    case "sharpen":
    case "emboss":
    case "edge":
      return convolve(copy, effect, params.amount ?? 1);
    case "duotone": {
      const data = getImageData(copy);
      const d = data.data;
      const c1 = parseHex(params.color ?? "#1e3a8a");
      const c2 = parseHex(params.color2 ?? "#fbbf24");
      for (let i = 0; i < d.length; i += 4) {
        const gray =
          (0.299 * d[i]! + 0.587 * d[i + 1]! + 0.114 * d[i + 2]!) / 255;
        d[i] = clamp255(c1[0] + (c2[0] - c1[0]) * gray);
        d[i + 1] = clamp255(c1[1] + (c2[1] - c1[1]) * gray);
        d[i + 2] = clamp255(c1[2] + (c2[2] - c1[2]) * gray);
      }
      putImageData(copy, data);
      return copy;
    }
    case "pixelate": {
      const block = Math.max(2, Math.round(params.blockSize ?? 12));
      const small = document.createElement("canvas");
      small.width = Math.max(1, Math.ceil(copy.width / block));
      small.height = Math.max(1, Math.ceil(copy.height / block));
      const sctx = small.getContext("2d");
      if (!sctx) return copy;
      sctx.imageSmoothingEnabled = false;
      sctx.drawImage(copy, 0, 0, small.width, small.height);
      const out = document.createElement("canvas");
      out.width = copy.width;
      out.height = copy.height;
      const octx = out.getContext("2d");
      if (!octx) return copy;
      octx.imageSmoothingEnabled = false;
      octx.drawImage(small, 0, 0, out.width, out.height);
      return out;
    }
    case "sketch":
    case "halftone":
      return convolve(copy, effect === "sketch" ? "emboss" : "edge", 1);
    default:
      return copy;
  }
}

function convolve(
  canvas: HTMLCanvasElement,
  kind: "sharpen" | "emboss" | "edge",
  strength: number,
): HTMLCanvasElement {
  const kernels: Record<typeof kind, number[]> = {
    sharpen: [0, -1, 0, -1, 5, -1, 0, -1, 0],
    emboss: [-2, -1, 0, -1, 1, 1, 0, 1, 2],
    edge: [-1, -1, -1, -1, 8, -1, -1, -1, -1],
  };
  const kernel = kernels[kind].map((v) => v * strength);
  const src = getImageData(canvas);
  const out = new ImageData(src.width, src.height);
  const w = src.width;
  const h = src.height;
  const s = src.data;
  const d = out.data;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let ki = 0;
      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const idx = ((y + ky) * w + (x + kx)) * 4;
          const k = kernel[ki++]!;
          r += s[idx]! * k;
          g += s[idx + 1]! * k;
          b += s[idx + 2]! * k;
        }
      }
      const di = (y * w + x) * 4;
      d[di] = clamp255(kind === "emboss" ? r + 128 : r);
      d[di + 1] = clamp255(kind === "emboss" ? g + 128 : g);
      d[di + 2] = clamp255(kind === "emboss" ? b + 128 : b);
      d[di + 3] = s[di + 3]!;
    }
  }
  putImageData(canvas, out);
  return canvas;
}

export function applyVignette(
  canvas: HTMLCanvasElement,
  amount = 0.6,
): HTMLCanvasElement {
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const g = ctx.createRadialGradient(
    canvas.width / 2,
    canvas.height / 2,
    canvas.width * 0.2,
    canvas.width / 2,
    canvas.height / 2,
    Math.max(canvas.width, canvas.height) * 0.7,
  );
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, `rgba(0,0,0,${amount})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

export function removeNearColorBackground(
  canvas: HTMLCanvasElement,
  target: [number, number, number],
  tolerance = 40,
): HTMLCanvasElement {
  const data = getImageData(canvas);
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const dr = Math.abs(d[i]! - target[0]);
    const dg = Math.abs(d[i + 1]! - target[1]);
    const db = Math.abs(d[i + 2]! - target[2]);
    if (dr + dg + db < tolerance * 3) {
      d[i + 3] = 0;
    }
  }
  putImageData(canvas, data);
  return canvas;
}
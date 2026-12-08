import { describe, expect, it } from "vitest";

import { extractPalette } from "@/lib/imagens/palette";

describe("extractPalette", () => {
  it("returns dominant solid color", () => {
    const data = new Uint8ClampedArray(4 * 4);
    for (let i = 0; i < data.length; i += 4) {
      data[i] = 255;
      data[i + 1] = 0;
      data[i + 2] = 0;
      data[i + 3] = 255;
    }
    const palette = extractPalette(data, 3);
    expect(palette[0]?.hex.toLowerCase()).toBe("#f80000");
    expect(palette[0]?.weight).toBe(1);
  });
});
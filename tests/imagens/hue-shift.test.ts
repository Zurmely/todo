import { describe, expect, it } from "vitest";

import { shiftHueOnImageData } from "@/lib/imagens/hue-shift";

describe("shiftHueOnImageData", () => {
  it("changes red pixel when shifting hue", () => {
    const pixels = new Uint8ClampedArray([255, 0, 0, 255]);
    const data = { data: pixels } as ImageData;
    shiftHueOnImageData(data, 120);
    expect(pixels[1]).toBeGreaterThan(0);
  });
});
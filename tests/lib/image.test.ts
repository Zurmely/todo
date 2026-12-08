import { describe, expect, it } from "vitest";

import { fitDimensions } from "@/lib/client/image";

describe("fitDimensions", () => {
  it("keeps size when under max", () => {
    expect(fitDimensions(400, 300, 1920)).toEqual({ width: 400, height: 300 });
  });

  it("scales down the longest side", () => {
    const { width, height } = fitDimensions(4000, 2000, 1000);
    expect(width).toBe(1000);
    expect(height).toBe(500);
  });
});
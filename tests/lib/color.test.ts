import { describe, expect, it } from "vitest";

import { colorFromHex, hexToRgb, rgbToHex } from "@/lib/design/color";

describe("color conversions", () => {
  it("parses white and black hex", () => {
    expect(hexToRgb("#ffffff")).toEqual({ r: 255, g: 255, b: 255 });
    expect(hexToRgb("#000")).toEqual({ r: 0, g: 0, b: 0 });
  });

  it("round-trips known brand blue", () => {
    const formats = colorFromHex("#2563eb");
    expect(formats.rgbValues).toEqual({ r: 37, g: 99, b: 235 });
    expect(rgbToHex(formats.rgbValues)).toBe("#2563eb");
  });

  it("includes oklch string", () => {
    const formats = colorFromHex("#2563eb");
    expect(formats.oklch.startsWith("oklch(")).toBe(true);
  });
});
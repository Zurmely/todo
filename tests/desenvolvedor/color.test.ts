import { describe, expect, it } from "vitest";

import { COLOR_TEST_FIXTURES, parseHex } from "@/lib/desenvolvedor/color";

describe("desenvolvedor/color", () => {
  it("parses hex fixtures", () => {
    for (const fx of COLOR_TEST_FIXTURES) {
      const r = parseHex(fx.hex);
      expect(r.ok).toBe(true);
      if (r.ok) expect(r.rgb).toEqual(fx.expectRgb);
    }
  });
});
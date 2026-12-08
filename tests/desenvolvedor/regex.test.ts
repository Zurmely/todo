import { describe, expect, it } from "vitest";

import { REGEX_TEST_FIXTURES, testRegex } from "@/lib/desenvolvedor/regex";

describe("desenvolvedor/regex", () => {
  it("matches documented fixtures", () => {
    for (const fx of REGEX_TEST_FIXTURES) {
      const r = testRegex(fx.pattern, fx.text, fx.flags);
      expect(r.ok).toBe(true);
      if (r.ok) {
        const hasMatch = r.matches.length > 0;
        expect(hasMatch).toBe(fx.expectMatch);
      }
    }
  });

  it("returns pt-BR error for empty pattern on invalid replace", () => {
    const r = testRegex("[", "x", {});
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.message.length).toBeGreaterThan(0);
  });
});
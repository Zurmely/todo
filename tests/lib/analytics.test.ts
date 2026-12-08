import { describe, expect, it } from "vitest";

import { analyticsTokenFromEnv } from "@/lib/analytics";

describe("analyticsTokenFromEnv", () => {
  it("returns undefined in development", () => {
    expect(
      analyticsTokenFromEnv({
        DEV: true,
        PUBLIC_CF_WEB_ANALYTICS_TOKEN: "abc",
      }),
    ).toBeUndefined();
  });

  it("returns undefined when no token is set in production", () => {
    expect(analyticsTokenFromEnv({ DEV: false })).toBeUndefined();
  });

  it("prefers PUBLIC_CF_WEB_ANALYTICS_TOKEN over PUBLIC_CF_BEACON_TOKEN", () => {
    expect(
      analyticsTokenFromEnv({
        DEV: false,
        PUBLIC_CF_WEB_ANALYTICS_TOKEN: "primary",
        PUBLIC_CF_BEACON_TOKEN: "legacy",
      }),
    ).toBe("primary");
  });

  it("falls back to PUBLIC_CF_BEACON_TOKEN", () => {
    expect(
      analyticsTokenFromEnv({
        DEV: false,
        PUBLIC_CF_BEACON_TOKEN: "legacy-token",
      }),
    ).toBe("legacy-token");
  });

  it("trims whitespace and ignores empty strings", () => {
    expect(
      analyticsTokenFromEnv({
        DEV: false,
        PUBLIC_CF_WEB_ANALYTICS_TOKEN: "  ",
      }),
    ).toBeUndefined();
    expect(
      analyticsTokenFromEnv({
        DEV: false,
        PUBLIC_CF_WEB_ANALYTICS_TOKEN: "  tok  ",
      }),
    ).toBe("tok");
  });
});
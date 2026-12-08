import { describe, expect, it } from "vitest";

import { convertCase } from "@/lib/texto/case";

describe("convertCase", () => {
  it("converts to snake_case", () => {
    expect(convertCase("Ola Mundo", "snake")).toBe("ola_mundo");
  });

  it("converts to camelCase", () => {
    expect(convertCase("foo_bar-baz", "camel")).toBe("fooBarBaz");
  });

  it("uppercases", () => {
    expect(convertCase("abc", "upper")).toBe("ABC");
  });
});
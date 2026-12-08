import { describe, expect, it } from "vitest";

import { formatCurrency, formatNumber } from "@/lib/format";

describe("pt-BR format", () => {
  it("formats numbers with Brazilian separators", () => {
    const formatted = formatNumber(1234.5);
    expect(formatted.includes("1")).toBe(true);
    expect(formatted).not.toBe("1234.5");
  });

  it("formats BRL", () => {
    const formatted = formatCurrency(10);
    expect(formatted.includes("R$")).toBe(true);
  });
});

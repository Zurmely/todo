import { describe, expect, it } from "vitest";

import { markdownToHtml } from "@/lib/texto/markdown";

describe("markdownToHtml", () => {
  it("renders headings and emphasis", () => {
    const html = markdownToHtml("# Título\n\n**negrito** e *itálico*");
    expect(html).toContain("<h1>");
    expect(html).toContain("<strong>negrito</strong>");
    expect(html).toContain("<em>itálico</em>");
  });

  it("escapes raw html", () => {
    const html = markdownToHtml("<script>alert(1)</script>");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });

  it("renders fenced code", () => {
    const html = markdownToHtml("```\nconst x = 1;\n```");
    expect(html).toContain("<pre><code>");
    expect(html).toContain("const x = 1;");
  });
});
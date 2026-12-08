import { describe, expect, it } from "vitest";

import { resolveToolCardMark, resolveToolCardTitle, stripSectionTitlePrefix } from "@/lib/tool-cards";
import { groupToolsBySection } from "@/lib/tool-sections";
import { toolsIn } from "@/tools";

describe("tool card marks", () => {
  it("assigns unique marks to each matematica area tool", () => {
    const areaTools = toolsIn("matematica").filter((t) => t.slug.startsWith("area-"));
    expect(areaTools.length).toBe(13);
    const marks = areaTools.map((t) => resolveToolCardMark(t));
    expect(new Set(marks).size).toBe(marks.length);
  });

  it("maps circle area to circle silhouette", () => {
    expect(resolveToolCardMark({ slug: "area-circulo", category: "matematica" })).toBe("circle");
  });
});

describe("tool card titles", () => {
  it("strips Área do/da when section is areas", () => {
    expect(stripSectionTitlePrefix("Área do círculo", "areas")).toBe("círculo");
    expect(stripSectionTitlePrefix("Área da elipse", "areas")).toBe("elipse");
  });

  it("prefers cardTitle from copy", () => {
    const title = resolveToolCardTitle(
      { title: "Área do círculo" },
      { cardTitle: "Círculo" },
      "areas",
    );
    expect(title).toBe("Círculo");
  });

  it("keeps full title outside sectioned prefix rules", () => {
    expect(
      resolveToolCardTitle({ title: "Área do círculo" }, undefined, undefined),
    ).toBe("Área do círculo");
  });
});

describe("matematica sections", () => {
  it("groups area tools under areas section", () => {
    const groups = groupToolsBySection("matematica", toolsIn("matematica"));
    expect(groups).not.toBeNull();
    const areas = groups!.find((g) => g.section.id === "areas");
    expect(areas?.tools.length).toBe(13);
  });
});

const visualPassCategories = ["brasil", "pdf", "imagens", "desenvolvedor"] as const;

describe("visual pass categories", () => {
  for (const categoryId of visualPassCategories) {
    it(`assigns unique marks to each ${categoryId} tool`, () => {
      const tools = toolsIn(categoryId);
      expect(tools.length).toBeGreaterThan(0);
      const marks = tools.map((t) => resolveToolCardMark(t));
      expect(new Set(marks).size).toBe(marks.length);
    });

    it(`groups ${categoryId} tools into sections`, () => {
      const tools = toolsIn(categoryId);
      const groups = groupToolsBySection(categoryId, tools);
      expect(groups).not.toBeNull();
      const grouped = groups!.reduce((sum, g) => sum + g.tools.length, 0);
      expect(grouped).toBe(tools.length);
    });
  }

  it("shortens brasil gerador card titles", () => {
    expect(
      resolveToolCardTitle({ title: "Gerador de CPF" }, undefined, "geradores"),
    ).toBe("CPF");
  });

  it("shortens pdf convert card titles", () => {
    expect(
      resolveToolCardTitle({ title: "HTML para PDF" }, undefined, "converter-para-pdf"),
    ).toBe("HTML");
    expect(
      resolveToolCardTitle({ title: "PDF para JPG" }, undefined, "converter-do-pdf"),
    ).toBe("JPG");
  });
});
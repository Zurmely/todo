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
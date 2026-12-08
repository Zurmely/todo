import { describe, expect, it } from "vitest";

import { normalizeRegistryKeywords, stripTitleMatchingTags } from "@/lib/copy";

describe("copy/keywords", () => {
  it("removes keywords that match the tool title or slug", () => {
    expect(
      stripTitleMatchingTags({
        slug: "uuid-generator",
        title: "Gerador de UUID",
        keywords: ["uuid", "uuid-generator", "identificador"],
      }),
    ).toEqual(["identificador"]);
  });

  it("deduplicates normalized keywords", () => {
    const kw = normalizeRegistryKeywords({
      slug: "crop-video",
      title: "Recortar vídeo",
      keywords: ["vídeo", "Vídeo", "editar", "exportar", "mp4"],
    });
    expect(kw).toEqual(["editar", "exportar", "mp4"]);
  });
});
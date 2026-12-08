import { describe, expect, it } from "vitest";

import {
  buildCategoryListingIntro,
  copyTextsEquivalent,
  findVitrineNegativePhrases,
  isAffirmativeVitrineDescription,
  keywordMatchesTitleOrSlug,
  listKeywordPolicyViolations,
  normalizeForCopyCompare,
  stripTitleMatchingTags,
  titleDescriptionDuplicate,
  validateDescriptionLength,
} from "@/lib/copy";

describe("copy normalize", () => {
  it("ignora acentos e caixa", () => {
    expect(normalizeForCopyCompare("Gerador de CPF")).toBe("gerador de cpf");
    expect(normalizeForCopyCompare("  Regra   de 3  ")).toBe("regra de 3");
  });

  it("detecta duplicata título/descrição", () => {
    expect(copyTextsEquivalent("Gerador de CPF", "gerador de cpf.")).toBe(true);
    expect(titleDescriptionDuplicate("MDC", "Mínimo divisor comum")).toBe(false);
  });
});

describe("keyword policy", () => {
  it("remove tag igual ao título ou slug", () => {
    expect(
      stripTitleMatchingTags({
        slug: "gerador-cpf",
        title: "Gerador de CPF",
        keywords: ["gerador de cpf", "cpf", "teste", "cpf"],
      }),
    ).toEqual(["cpf", "teste"]);
  });

  it("detecta violações", () => {
    const violations = listKeywordPolicyViolations({
      slug: "mdc",
      title: "MDC",
      keywords: ["mdc", "divisor"],
    });
    expect(violations.some((v) => v.includes("mdc"))).toBe(true);
  });

  it("matches title or slug", () => {
    expect(keywordMatchesTitleOrSlug("MMC", { slug: "mmc", title: "MMC" })).toBe(true);
    expect(keywordMatchesTitleOrSlug("divisor", { slug: "mmc", title: "MMC" })).toBe(false);
  });
});

describe("vitrine description heuristics", () => {
  it("flags negative privacy hooks", () => {
    expect(findVitrineNegativePhrases("Processa no navegador, sem enviar dados.")).toContain(
      "sem enviar",
    );
    expect(isAffirmativeVitrineDescription("Valida CPF com máscara opcional.")).toBe(true);
  });

  it("validates description length bounds", () => {
    expect(validateDescriptionLength("Curto").ok).toBe(false);
    expect(
      validateDescriptionLength(
        "Comprime PDF no navegador e reduz o tamanho mantendo a leitura.",
      ).ok,
    ).toBe(true);
  });
});

describe("category intro", () => {
  it("combina tema e rótulo sem repetir tools", () => {
    expect(buildCategoryListingIntro("Brasil", "CPF, CNPJ e documentos")).toMatch(
      /Ferramentas de Brasil/,
    );
  });
});
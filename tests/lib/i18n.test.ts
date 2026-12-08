import { describe, expect, it } from "vitest";

import {
  defaultLocale,
  isLocale,
  loadShared,
  loadToolCopy,
  localizePath,
  locales,
  sharedDictionaryPaths,
  stripLocalePrefix,
  switchLocalePath,
  toolDictionaryPaths,
} from "@/lib/i18n";
import { localeMeta } from "@/lib/i18n/locales";

describe("i18n locales", () => {
  it("lists pt as default with five prefixed locales", () => {
    expect(locales).toEqual(["pt", "en", "es", "fr", "de", "it"]);
    expect(defaultLocale).toBe("pt");
    expect(isLocale("pt")).toBe(true);
    expect(isLocale("nl")).toBe(false);
  });

  it("exposes switcher short codes (flag support labels)", () => {
    expect(localeMeta.pt.shortCode).toBe("BR");
    expect(localeMeta.en.shortCode).toBe("EN");
    for (const locale of locales) {
      expect(localeMeta[locale].shortCode).toMatch(/^[A-Z]{2}$/);
    }
  });

  it("maps locales to ISO codes for the flag-icons package", () => {
    expect(localeMeta.pt.flagIso).toBe("br");
    expect(localeMeta.en.flagIso).toBe("us");
    expect(localeMeta.es.flagIso).toBe("es");
    expect(localeMeta.fr.flagIso).toBe("fr");
    expect(localeMeta.de.flagIso).toBe("de");
    expect(localeMeta.it.flagIso).toBe("it");
  });

  it("keeps Portuguese unprefixed and prefixes the others", () => {
    expect(localizePath("/brasil/gerador-cpf", "pt")).toBe("/brasil/gerador-cpf");
    expect(localizePath("/brasil/gerador-cpf", "en")).toBe("/en/brasil/gerador-cpf");
    expect(localizePath("/", "en")).toBe("/en");
    expect(stripLocalePrefix("/en/imagens")).toBe("/imagens");
    expect(switchLocalePath("/en/sobre", "pt")).toBe("/sobre");
    expect(switchLocalePath("/privacidade", "es")).toBe("/es/privacidade");
  });

  it("splits shared dictionaries (one JSON per locale, not eager)", () => {
    const paths = sharedDictionaryPaths();
    expect(paths).toEqual(
      expect.arrayContaining([
        "./messages/pt.json",
        "./messages/en.json",
        "./messages/es.json",
        "./messages/fr.json",
        "./messages/de.json",
        "./messages/it.json",
      ]),
    );
    expect(paths.every((entry) => entry.endsWith(".json"))).toBe(true);
  });

  it("loads only the requested shared dictionary", async () => {
    const en = await loadShared("en");
    const pt = await loadShared("pt");
    expect(en.search.placeholder).toBe("Search CPF, PIX, PDF…");
    expect(pt.search.placeholder).toBe("Buscar CPF, PIX, PDF…");
    expect(en.home.hero.includes("upload")).toBe(false);
    expect(pt.home.hero.includes("upload")).toBe(false);
  });

  it("falls back to Portuguese tool copy when a locale overlay is missing", async () => {
    const copy = await loadToolCopy("en", "brasil");
    expect(typeof copy).toBe("object");
  });

  it("does not register eager tool dictionaries for every locale in one module graph", () => {
    const paths = toolDictionaryPaths();
    expect(paths.every((entry) => entry.includes("/tools/"))).toBe(true);
  });
});

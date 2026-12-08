import { describe, expect, it } from "vitest";
import {
  formatTitulo,
  generateTitulo,
  isValidTitulo,
  tituloUf,
} from "../../src/lib/brasil/titulo-eleitor";

describe("isValidTitulo", () => {
  it("accepts generated values with and without mask", () => {
    const raw = generateTitulo({ uf: "RJ" });
    expect(isValidTitulo(raw)).toBe(true);
    expect(isValidTitulo(formatTitulo(raw))).toBe(true);
  });

  it("rejects empty, short, and invalid UF codes", () => {
    expect(isValidTitulo("")).toBe(false);
    expect(isValidTitulo("12345678901")).toBe(false);
    expect(isValidTitulo("123456789901")).toBe(false);
  });

  it("rejects a flipped check digit", () => {
    const raw = generateTitulo({ uf: "BA" });
    const digits = raw.replace(/\D/g, "");
    const last = digits[11] === "0" ? "1" : "0";
    expect(isValidTitulo(digits.slice(0, 11) + last)).toBe(false);
  });
});

describe("generateTitulo", () => {
  it("returns 12 digits that validate", () => {
    for (let i = 0; i < 20; i++) {
      const value = generateTitulo();
      expect(value).toMatch(/^\d{12}$/);
      expect(isValidTitulo(value)).toBe(true);
    }
  });

  it("embeds the requested UF code", () => {
    const sp = generateTitulo({ uf: "SP" });
    expect(sp.slice(8, 10)).toBe("01");
    expect(tituloUf(sp)).toBe("SP");
    expect(isValidTitulo(sp)).toBe(true);

    const mg = generateTitulo({ uf: "MG" });
    expect(mg.slice(8, 10)).toBe("02");
    expect(tituloUf(mg)).toBe("MG");
    expect(isValidTitulo(mg)).toBe(true);
  });

  it("masks as 0000 0000 0000", () => {
    const value = generateTitulo({ masked: true, uf: "PE" });
    expect(value).toMatch(/^\d{4} \d{4} \d{4}$/);
    expect(isValidTitulo(value)).toBe(true);
  });
});

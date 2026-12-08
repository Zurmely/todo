import { describe, expect, it } from "vitest";
import { BANCOS, findBancos, getBanco, normalizeBancoCodigo } from "../../src/lib/brasil/bancos";

describe("consulta número do banco", () => {
  it("contém a tabela COMPE estática dos bancos mais usados", () => {
    expect(BANCOS.length).toBeGreaterThan(100);
    expect(getBanco("001")?.nome).toMatch(/Banco do Brasil/i);
    expect(getBanco("237")?.nome).toMatch(/Bradesco/i);
    expect(getBanco("341")?.nome).toMatch(/Ita[uú]/i);
    expect(getBanco("104")?.nome).toMatch(/Caixa/i);
    expect(getBanco("033")?.nome).toMatch(/Santander/i);
    expect(getBanco("260")?.nome).toMatch(/Nu/i);
  });

  it("normaliza código e busca por nome", () => {
    expect(normalizeBancoCodigo("1")).toBe("001");
    expect(getBanco("1")?.codigo).toBe("001");
    expect(findBancos("237")[0]?.codigo).toBe("237");
    const byName = findBancos("bradesco");
    expect(byName.some((b) => b.codigo === "237")).toBe(true);
    expect(findBancos("zzzz-banco-inexistente")).toEqual([]);
  });

  it("lista completa quando a busca é vazia", () => {
    expect(findBancos("").length).toBe(BANCOS.length);
  });
});

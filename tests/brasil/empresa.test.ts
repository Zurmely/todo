import { describe, expect, it } from "vitest";
import { isValidCnpj } from "../../src/lib/brasil/cnpj";
import { generateEmpresa } from "../../src/lib/brasil/empresa";
import { isValidIe, UFS } from "../../src/lib/brasil/ie";

describe("gerador de empresas", () => {
  it("gera empresa fictícia com CNPJ e IE checksum-válidos", () => {
    const empresa = generateEmpresa({ uf: "SP", masked: true });
    expect(empresa.uf).toBe("SP");
    expect(empresa.ufNome).toBe("São Paulo");
    expect(empresa.razaoSocial.length).toBeGreaterThan(3);
    expect(empresa.nomeFantasia.length).toBeGreaterThan(2);
    expect(isValidCnpj(empresa.cnpj)).toBe(true);
    expect(empresa.cnpj).toMatch(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/);
    expect(isValidIe("SP", empresa.inscricaoEstadual)).toBe(true);
    expect(empresa.cep).toMatch(/^\d{5}-\d{3}$/);
    expect(empresa.socios.length).toBeGreaterThanOrEqual(1);
    expect(empresa.socios[0]?.qualificacao).toBe("Sócio-Administrador");
    expect(empresa.email).toMatch(/@/);
    expect(empresa.abertura).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("respeita UF pedida e gera sem máscara", () => {
    for (const uf of UFS) {
      const empresa = generateEmpresa({ uf, masked: false });
      expect(empresa.uf).toBe(uf);
      expect(isValidCnpj(empresa.cnpj)).toBe(true);
      expect(isValidIe(uf, empresa.inscricaoEstadual)).toBe(true);
      expect(empresa.cnpj).toMatch(/^[0-9]{14}$/);
    }
  });
});

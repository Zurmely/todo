import { describe, expect, it } from "vitest";
import {
  CONTRATO_SOCIAL_DISCLAIMER,
  contratoSocialFilename,
  renderContratoSocial,
} from "../../src/lib/brasil/contrato-social";

describe("contrato social placeholders", () => {
  it("fills razão, CNPJ, sócios, capital and sede and keeps the legal disclaimer", () => {
    const md = renderContratoSocial({
      razaoSocial: "Fábrica de Testes LTDA",
      cnpj: "11222333000181",
      capital: 10000,
      endereco: "Rua das Flores, 100",
      cidade: "Campinas",
      uf: "SP",
      objetoSocial: "desenvolvimento de software",
      socios: [
        { nome: "Ana Silva", cpf: "39053344705", quotas: 60 },
        { nome: "Bruno Souza", cpf: "12345678900", quotas: 40 },
      ],
    });
    expect(md).toContain("Fábrica de Testes LTDA");
    expect(md).toContain("11.222.333/0001-81");
    expect(md).toContain("Ana Silva");
    expect(md).toContain("390.533.447-05");
    expect(md).toContain("Rua das Flores, 100");
    expect(md).toContain("Campinas");
    expect(md).toContain("desenvolvimento de software");
    expect(md).toContain("R$");
    expect(md).toContain(CONTRATO_SOCIAL_DISCLAIMER);
    expect(md).toMatch(/não é assessoria jurídica/i);
    expect(md).toContain("Não registrar na Junta Comercial");
  });

  it("keeps placeholders when fields are missing", () => {
    const txt = renderContratoSocial(
      {
        razaoSocial: "",
        socios: [],
        capital: "x",
        endereco: "",
      },
      "txt",
    );
    expect(txt).toContain("[RAZÃO SOCIAL]");
    expect(txt).toContain("[CNPJ]");
    expect(txt).toContain("[ENDEREÇO DA SEDE]");
    expect(txt).toContain("[SÓCIO 1]");
    expect(txt).not.toMatch(/JuntaSP|ICP-Brasil assinatura válida/i);
  });

  it("names a local download file", () => {
    expect(contratoSocialFilename("Fábrica de Testes LTDA", "md")).toBe(
      "fabrica-de-testes-ltda.md",
    );
    expect(contratoSocialFilename("Fábrica de Testes LTDA", "txt")).toBe(
      "fabrica-de-testes-ltda.txt",
    );
  });
});

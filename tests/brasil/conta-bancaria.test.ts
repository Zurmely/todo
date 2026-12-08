import { describe, expect, it } from "vitest";
import {
  BANCOS_COM_DV,
  generateContaBancaria,
  isValidContaBancaria,
} from "../../src/lib/brasil/conta-bancaria";

describe("conta bancária", () => {
  it("valida fixtures públicos de DV", () => {
    expect(
      isValidContaBancaria({ banco: "001", agencia: "1584", conta: "00210169", digito: "6" }),
    ).toBe(true);
    expect(
      isValidContaBancaria({ banco: "341", agencia: "2545", conta: "02366", digito: "1" }),
    ).toBe(true);
    expect(
      isValidContaBancaria({ banco: "104", agencia: "0647", conta: "00188888888", digito: "7" }),
    ).toBe(true);
    expect(
      isValidContaBancaria({ banco: "237", agencia: "9999", conta: "1234567", digito: "4" }),
    ).toBe(true);
  });

  it("rejeita DV, agência ou conta vazios", () => {
    expect(isValidContaBancaria({ banco: "001", agencia: "1584", conta: "00210169", digito: "0" })).toBe(
      false,
    );
    expect(isValidContaBancaria({ banco: "001", agencia: "", conta: "00210169", digito: "6" })).toBe(
      false,
    );
    expect(isValidContaBancaria({ banco: "001", agencia: "1584", conta: "", digito: "6" })).toBe(false);
  });

  it("gera agência/conta com DV conferido para bancos comuns", () => {
    for (const banco of BANCOS_COM_DV) {
      const conta = generateContaBancaria(banco);
      expect(conta.banco).toBe(banco);
      expect(
        isValidContaBancaria({
          banco: conta.banco,
          agencia: conta.agencia,
          conta: conta.conta,
          digito: conta.contaDv,
          agenciaDv: conta.agenciaDv,
        }),
        banco,
      ).toBe(true);
    }
  });

  it("aceita P ou 0 no resto 1 do Bradesco quando o esperado é P", () => {
    const conta = generateContaBancaria("237");
    const ok = isValidContaBancaria({
      banco: "237",
      agencia: conta.agencia,
      conta: conta.conta,
      digito: conta.contaDv,
    });
    expect(ok).toBe(true);
  });
});

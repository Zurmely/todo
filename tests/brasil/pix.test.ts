import { describe, expect, it } from "vitest";
import {
  buildPix,
  buildPixPayload,
  crc16ccitt,
  detectPixKeyType,
  maskPixKey,
  parsePixPayload,
  pixPayloadToQrSvg,
} from "../../src/lib/brasil/pix";
import { payloadToQrMatrix } from "../../src/lib/brasil/pix-qr";

/** Known static BR Code (EVP + amount) used to pin CRC16-CCITT. */
const KNOWN_BR_CODE =
  "00020101021126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-42665544000052040000530398654041.005802BR5913FULANO DE TAL6008BRASILIA62070503***6304";

describe("PIX EMV payload", () => {
  it("rejects an empty key", () => {
    const result = buildPix({ chave: "  ", nome: "Loja", cidade: "Sao Paulo" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/vazia/i);
  });

  it("masks CPF and CNPJ keys without checksum validation", () => {
    expect(detectPixKeyType("390.533.447-05")).toBe("cpf");
    expect(maskPixKey("39053344705")).toBe("390.533.447-05");
    expect(detectPixKeyType("12.345.678/0001-95")).toBe("cnpj");
    expect(maskPixKey("12345678000195")).toBe("12.345.678/0001-95");
    expect(detectPixKeyType("nome@empresa.com")).toBe("email");
    expect(detectPixKeyType("123e4567-e12b-12d1-a456-426655440000")).toBe("evp");
    expect(detectPixKeyType("+5511999998888")).toBe("phone");
  });

  it("matches the CRC-CCITT-FALSE vector for '123456789'", () => {
    expect(crc16ccitt("123456789")).toBe("29B1");
  });

  it("builds a static payload whose CRC matches CRC16-CCITT of the body", () => {
    const payload = buildPixPayload({
      chave: "123e4567-e12b-12d1-a456-426655440000",
      nome: "Fulano de Tal",
      cidade: "Brasilia",
      valor: 1,
      txid: "***",
    });
    expect(payload.startsWith("000201")).toBe(true);
    expect(payload.includes("br.gov.bcb.pix")).toBe(true);
    expect(payload.endsWith("F95B")).toBe(true);
    expect(payload.endsWith(crc16ccitt(payload.slice(0, -4)))).toBe(true);
    const parsed = parsePixPayload(payload);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.parsed.chave).toBe("123e4567-e12b-12d1-a456-426655440000");
      expect(parsed.parsed.valor).toBe("1.00");
      expect(parsed.parsed.txid).toBe("***");
    }
  });

  it("validates a known BR Code CRC16", () => {
    const crc = crc16ccitt(KNOWN_BR_CODE);
    const full = `${KNOWN_BR_CODE}${crc}`;
    const parsed = parsePixPayload(full);
    expect(parsed.ok).toBe(true);
    expect(crc).toMatch(/^[0-9A-F]{4}$/);
    const tampered = `${KNOWN_BR_CODE}0000`;
    expect(parsePixPayload(tampered).ok).toBe(false);
  });

  it("roundtrips parse → rebuild CRC on the known vector", () => {
    const crc = crc16ccitt(KNOWN_BR_CODE);
    const full = `${KNOWN_BR_CODE}${crc}`;
    expect(parsePixPayload(full).ok).toBe(true);
    expect(full.slice(-8, -4)).toBe("6304");
  });
});

describe("PIX QR", () => {
  it("emits an SVG QR with finder patterns", () => {
    const payload = buildPixPayload({
      chave: "teste@pix.dev",
      nome: "Loja Teste",
      cidade: "Sao Paulo",
      valor: "12.34",
    });
    expect(payloadToQrMatrix("HELLO WORLD").length).toBe(21);
    const matrix = payloadToQrMatrix(payload);
    expect(matrix.length).toBeGreaterThanOrEqual(21);
    expect(matrix.length % 4).toBe(1);
    expect(matrix[0]?.[0]).toBe(true);
    expect(matrix[0]?.[6]).toBe(true);
    expect(matrix[6]?.[0]).toBe(true);
    expect(matrix[3]?.[3]).toBe(true);
    const svg = pixPayloadToQrSvg(payload);
    expect(svg.startsWith("<svg")).toBe(true);
    expect(svg).toContain('fill="#000"');
    expect(svg).toContain("</svg>");
  });
});

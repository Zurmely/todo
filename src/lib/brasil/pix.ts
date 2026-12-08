import { onlyDigits, stripAccents } from "./mod";
import { matrixToSvg, payloadToQrMatrix } from "./pix-qr";

/** BACEN BR Code / EMV merchant-account GUI. Never call DICT or a PSP. */
export const PIX_GUI = "br.gov.bcb.pix";

export type PixKeyType = "cpf" | "cnpj" | "email" | "phone" | "evp";

export type PixPayloadInput = {
  chave: string;
  nome: string;
  cidade: string;
  valor?: number | string | null;
  txid?: string;
  descricao?: string;
};

export type ParsedPix = {
  chave: string;
  nome: string;
  cidade: string;
  valor: string | null;
  txid: string | null;
  descricao: string | null;
  payload: string;
};

export type PixBuildResult =
  | { ok: true; payload: string; chaveTipo: PixKeyType; chaveMascarada: string }
  | { ok: false; error: string };

export type PixQrOptions = {
  moduleSize?: number;
  margin?: number;
};

/**
 * CRC16-CCITT (0xFFFF / poly 0x1021) as required by EMVCo Merchant
 * Presented Mode. Input is the payload including the "6304" suffix.
 */
export function crc16ccitt(data: string): string {
  let crc = 0xffff;
  for (let i = 0; i < data.length; i++) {
    crc ^= data.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      if (crc & 0x8000) crc = ((crc << 1) ^ 0x1021) & 0xffff;
      else crc = (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export function emvTlv(id: string, value: string): string {
  if (!/^\d{2}$/.test(id)) {
    throw new Error("ID EMV deve ter 2 dígitos.");
  }
  if (value.length > 99) {
    throw new Error(`Campo EMV ${id} excede 99 caracteres.`);
  }
  return `${id}${String(value.length).padStart(2, "0")}${value}`;
}

export function parseEmvTlvs(
  payload: string,
): { id: string; value: string }[] {
  const out: { id: string; value: string }[] = [];
  let i = 0;
  while (i + 4 <= payload.length) {
    const id = payload.slice(i, i + 2);
    const len = Number(payload.slice(i + 2, i + 4));
    if (!Number.isInteger(len) || len < 0) {
      throw new Error("TLV EMV malformado.");
    }
    const start = i + 4;
    const end = start + len;
    if (end > payload.length) {
      throw new Error("TLV EMV truncado.");
    }
    out.push({ id, value: payload.slice(start, end) });
    i = end;
  }
  if (i !== payload.length) {
    throw new Error("TLV EMV com bytes sobrando.");
  }
  return out;
}

function toEmvText(input: string, max: number): string {
  const cleaned = stripAccents(input)
    .toUpperCase()
    .replace(/[^A-Z0-9 $%*+\-./:]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.slice(0, max);
}

/**
 * Detects PIX key kind from shape only (length / @ / UUID / E.164).
 * Does not run CPF or CNPJ check digits.
 */
export function detectPixKeyType(chave: string): PixKeyType | null {
  const raw = chave.trim();
  if (!raw) return null;
  if (raw.includes("@")) return "email";
  const uuid = raw.toLowerCase();
  if (
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(uuid)
  ) {
    return "evp";
  }
  const digits = onlyDigits(raw);
  if (raw.startsWith("+") && digits.length >= 12 && digits.length <= 13) {
    return "phone";
  }
  if (digits.length === 13 && digits.startsWith("55")) return "phone";
  if (digits.length === 11 && !raw.includes("@")) {
    // 11 digits: CPF or national phone without country code.
    if (raw.startsWith("+") || raw.startsWith("(") || raw.startsWith("0")) {
      return "phone";
    }
    return "cpf";
  }
  if (digits.length === 14) return "cnpj";
  if (digits.length === 12 && digits.startsWith("55")) return "phone";
  return null;
}

export function normalizePixKey(chave: string): string {
  const tipo = detectPixKeyType(chave);
  const raw = chave.trim();
  if (!tipo) return raw;
  if (tipo === "email") return raw.toLowerCase();
  if (tipo === "evp") return raw.toLowerCase();
  if (tipo === "cpf" || tipo === "cnpj") return onlyDigits(raw);
  if (tipo === "phone") {
    let digits = onlyDigits(raw);
    if (!digits.startsWith("55")) digits = `55${digits}`;
    return `+${digits}`;
  }
  return raw;
}

/** Visual mask for CPF/CNPJ keys. Other kinds are returned normalized. */
export function maskPixKey(chave: string): string {
  const tipo = detectPixKeyType(chave);
  const normalized = normalizePixKey(chave);
  if (tipo === "cpf") {
    const d = onlyDigits(normalized);
    if (d.length !== 11) return normalized;
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
  }
  if (tipo === "cnpj") {
    const d = onlyDigits(normalized);
    if (d.length !== 14) return normalized;
    return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
  }
  return normalized;
}

function formatPixAmount(valor: number | string): string {
  const n = typeof valor === "number" ? valor : Number(String(valor).replace(",", "."));
  if (!Number.isFinite(n) || n < 0) {
    throw new Error("Valor PIX inválido.");
  }
  const formatted = n.toFixed(2);
  if (formatted.length > 13) {
    throw new Error("Valor PIX excede 13 caracteres.");
  }
  return formatted;
}

function normalizeTxid(txid: string | undefined): string {
  const raw = (txid ?? "***").trim() || "***";
  const cleaned = raw.replace(/[^A-Za-z0-9]/g, "");
  if (raw === "***") return "***";
  if (!cleaned) return "***";
  return cleaned.slice(0, 25);
}

export function buildPixPayload(input: PixPayloadInput): string {
  const result = buildPix(input);
  if (!result.ok) throw new Error(result.error);
  return result.payload;
}

export function buildPix(input: PixPayloadInput): PixBuildResult {
  const chaveRaw = input.chave?.trim() ?? "";
  if (!chaveRaw) return { ok: false, error: "Chave PIX vazia." };
  const chaveTipo = detectPixKeyType(chaveRaw);
  if (!chaveTipo) {
    return {
      ok: false,
      error: "Chave PIX não reconhecida (CPF, CNPJ, e-mail, telefone ou EVP).",
    };
  }
  const chave = normalizePixKey(chaveRaw);
  if (!chave) return { ok: false, error: "Chave PIX vazia." };

  const nome = toEmvText(input.nome ?? "", 25);
  if (!nome) return { ok: false, error: "Informe o nome do recebedor." };
  const cidade = toEmvText(input.cidade ?? "", 15);
  if (!cidade) return { ok: false, error: "Informe a cidade do recebedor." };

  let descricao: string | undefined;
  if (input.descricao?.trim()) {
    descricao = toEmvText(input.descricao, 72);
  }

  const merchantParts = [emvTlv("00", PIX_GUI), emvTlv("01", chave)];
  if (descricao) merchantParts.push(emvTlv("02", descricao));
  const merchant = merchantParts.join("");

  const txid = normalizeTxid(input.txid);
  const additional = emvTlv("05", txid);

  const pieces = [
    emvTlv("00", "01"),
    emvTlv("01", "11"),
    emvTlv("26", merchant),
    emvTlv("52", "0000"),
    emvTlv("53", "986"),
  ];

  if (input.valor !== undefined && input.valor !== null && String(input.valor).trim() !== "") {
    try {
      pieces.push(emvTlv("54", formatPixAmount(input.valor)));
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : "Valor PIX inválido." };
    }
  }

  pieces.push(
    emvTlv("58", "BR"),
    emvTlv("59", nome),
    emvTlv("60", cidade),
    emvTlv("62", additional),
  );

  const withoutCrc = `${pieces.join("")}6304`;
  const payload = `${withoutCrc}${crc16ccitt(withoutCrc)}`;
  return {
    ok: true,
    payload,
    chaveTipo,
    chaveMascarada: maskPixKey(chaveRaw),
  };
}

export function isValidPixPayload(payload: string): boolean {
  return parsePixPayload(payload).ok;
}

export function parsePixPayload(
  payload: string,
): { ok: true; parsed: ParsedPix } | { ok: false; error: string } {
  // Keep spaces: EMV merchant name (ID 59) may contain them. Only strip copy-paste breaks.
  const compact = payload.replace(/[\r\n\t]/g, "").trim();
  if (compact.length < 20) return { ok: false, error: "Payload PIX curto demais." };
  if (!compact.startsWith("000201")) {
    return { ok: false, error: "Payload PIX deve começar com 000201." };
  }
  if (!compact.includes("6304") || compact.slice(-8, -4) !== "6304") {
    return { ok: false, error: "Payload PIX sem CRC (ID 63)." };
  }
  const body = compact.slice(0, -4);
  const given = compact.slice(-4).toUpperCase();
  const expected = crc16ccitt(body);
  if (given !== expected) {
    return { ok: false, error: `CRC16 inválido (esperado ${expected}).` };
  }

  let tlvs: { id: string; value: string }[];
  try {
    tlvs = parseEmvTlvs(compact);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "TLV inválido." };
  }

  const byId = new Map(tlvs.map((t) => [t.id, t.value]));
  const mai = byId.get("26");
  if (!mai) return { ok: false, error: "Payload PIX sem conta do recebedor (ID 26)." };

  let maiTlvs: { id: string; value: string }[];
  try {
    maiTlvs = parseEmvTlvs(mai);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "ID 26 inválido." };
  }
  const maiById = new Map(maiTlvs.map((t) => [t.id, t.value]));
  const gui = maiById.get("00")?.toLowerCase();
  if (gui !== PIX_GUI) {
    return { ok: false, error: "GUI PIX inválida." };
  }
  const chave = maiById.get("01") ?? "";
  if (!chave) return { ok: false, error: "Chave PIX vazia." };

  let txid: string | null = null;
  const additional = byId.get("62");
  if (additional) {
    try {
      const extra = parseEmvTlvs(additional);
      txid = extra.find((t) => t.id === "05")?.value ?? null;
    } catch {
      txid = null;
    }
  }

  return {
    ok: true,
    parsed: {
      chave,
      nome: byId.get("59") ?? "",
      cidade: byId.get("60") ?? "",
      valor: byId.get("54") ?? null,
      txid,
      descricao: maiById.get("02") ?? null,
      payload: compact,
    },
  };
}

export function pixPayloadToQrSvg(
  payload: string,
  options: PixQrOptions = {},
): string {
  const matrix = payloadToQrMatrix(payload);
  return matrixToSvg(matrix, options);
}

export function buildPixQr(
  input: PixPayloadInput,
  options: PixQrOptions = {},
): PixBuildResult & { svg?: string } {
  const built = buildPix(input);
  if (!built.ok) return built;
  return { ...built, svg: pixPayloadToQrSvg(built.payload, options) };
}

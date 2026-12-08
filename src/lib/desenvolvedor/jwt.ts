export type JwtParts = { header: string; payload: string; signature: string };

export function parseJwt(token: string):
  | { ok: true; parts: JwtParts; headerJson: unknown; payloadJson: unknown }
  | { ok: false; message: string } {
  const trimmed = token.trim().replace(/^Bearer\s+/i, "");
  if (!trimmed) return { ok: false, message: "Cole um token JWT." };
  const parts = trimmed.split(".");
  if (parts.length < 2) return { ok: false, message: "JWT deve ter pelo menos cabeçalho e payload." };
  const [headerB64, payloadB64, signature = ""] = parts;
  try {
    const headerJson = JSON.parse(decodeBase64Url(headerB64));
    const payloadJson = JSON.parse(decodeBase64Url(payloadB64));
    return {
      ok: true,
      parts: { header: headerB64, payload: payloadB64, signature },
      headerJson,
      payloadJson,
    };
  } catch {
    return { ok: false, message: "Não foi possível decodificar o JWT." };
  }
}

function decodeBase64Url(input: string): string {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((input.length + 3) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeBase64Url(input: string): string {
  const b64 = btoa(
    String.fromCharCode(...new TextEncoder().encode(input)),
  );
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function buildJwt(header: Record<string, unknown>, payload: Record<string, unknown>): string {
  const h = encodeBase64Url(JSON.stringify(header));
  const p = encodeBase64Url(JSON.stringify(payload));
  return `${h}.${p}.`;
}
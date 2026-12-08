export function cleanUrl(input: string): { ok: true; value: string } | { ok: false; message: string } {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, message: "Informe uma URL." };
  try {
    const url = new URL(trimmed);
    for (const key of [...url.searchParams.keys()]) {
      if (/^utm_/i.test(key) || key.toLowerCase() === "fbclid" || key.toLowerCase() === "gclid") {
        url.searchParams.delete(key);
      }
    }
    return { ok: true, value: url.toString() };
  } catch {
    return { ok: false, message: "URL inválida." };
  }
}

export function parseUrl(input: string):
  | {
      ok: true;
      parts: Record<string, string>;
    }
  | { ok: false; message: string } {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, message: "Informe uma URL." };
  try {
    const u = new URL(trimmed);
    const parts: Record<string, string> = {
      protocolo: u.protocol,
      host: u.host,
      hostname: u.hostname,
      porta: u.port || "(padrão)",
      caminho: u.pathname,
      busca: u.search,
      hash: u.hash,
      origem: u.origin,
    };
    u.searchParams.forEach((v, k) => {
      parts[`param:${k}`] = v;
    });
    return { ok: true, parts };
  } catch {
    return { ok: false, message: "URL inválida." };
  }
}

export function buildUtmUrl(base: string, params: Record<string, string>): { ok: true; value: string } | { ok: false; message: string } {
  if (!base.trim()) return { ok: false, message: "Informe a URL base." };
  try {
    const u = new URL(base);
    for (const [k, v] of Object.entries(params)) {
      if (v.trim()) u.searchParams.set(k, v.trim());
    }
    return { ok: true, value: u.toString() };
  } catch {
    return { ok: false, message: "URL base inválida." };
  }
}
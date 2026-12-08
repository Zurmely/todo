export function encodeBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

export function decodeBase64(text: string): { ok: true; value: string } | { ok: false; message: string } {
  const trimmed = text.replace(/\s/g, "");
  if (!trimmed) return { ok: true, value: "" };
  try {
    const binary = atob(trimmed);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return { ok: true, value: new TextDecoder().decode(bytes) };
  } catch {
    return { ok: false, message: "Base64 inválido." };
  }
}

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export function encodeBase32(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bits = 0;
  let value = 0;
  let output = "";
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

export function decodeBase32(input: string): { ok: true; value: string } | { ok: false; message: string } {
  const clean = input.toUpperCase().replace(/=+$/g, "").replace(/\s/g, "");
  if (!clean) return { ok: true, value: "" };
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const ch of clean) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx === -1) return { ok: false, message: "Base32 inválido." };
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return { ok: true, value: new TextDecoder().decode(Uint8Array.from(out)) };
}

export function encodeHex(text: string): string {
  return [...new TextEncoder().encode(text)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function decodeHex(input: string): { ok: true; value: string } | { ok: false; message: string } {
  const hex = input.replace(/\s/g, "");
  if (!hex) return { ok: true, value: "" };
  if (!/^[0-9a-fA-F]*$/.test(hex) || hex.length % 2 !== 0) {
    return { ok: false, message: "Hexadecimal inválido." };
  }
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return { ok: true, value: new TextDecoder().decode(bytes) };
}

export function encodeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function decodeHtml(text: string): string {
  const el = typeof document !== "undefined" ? document.createElement("textarea") : null;
  if (el) {
    el.innerHTML = text;
    return el.value;
  }
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

export function encodeUrl(text: string): string {
  return encodeURIComponent(text);
}

export function decodeUrl(text: string): { ok: true; value: string } | { ok: false; message: string } {
  try {
    return { ok: true, value: decodeURIComponent(text) };
  } catch {
    return { ok: false, message: "URL codificada inválida." };
  }
}

export function rot13(text: string): string {
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
  });
}

export function textToBinary(text: string): string {
  return [...text]
    .map((c) => c.charCodeAt(0).toString(2).padStart(8, "0"))
    .join(" ");
}

export function binaryToText(input: string): { ok: true; value: string } | { ok: false; message: string } {
  const parts = input.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return { ok: true, value: "" };
  try {
  const chars = parts.map((p) => {
    if (!/^[01]+$/.test(p)) throw new Error("inv");
    return String.fromCharCode(parseInt(p, 2));
  });
  return { ok: true, value: chars.join("") };
  } catch {
    return { ok: false, message: "Binário inválido. Use grupos de bits separados por espaço." };
  }
}

export function textToOctal(text: string): string {
  return [...text].map((c) => c.charCodeAt(0).toString(8)).join(" ");
}

export function octalToText(input: string): { ok: true; value: string } | { ok: false; message: string } {
  const parts = input.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return { ok: true, value: "" };
  try {
    const chars = parts.map((p) => {
      if (!/^[0-7]+$/.test(p)) throw new Error("inv");
      return String.fromCharCode(parseInt(p, 8));
    });
    return { ok: true, value: chars.join("") };
  } catch {
    return { ok: false, message: "Octal inválido." };
  }
}

export function textToCodePoints(text: string): string {
  return [...text].map((c) => c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")).join(" ");
}

export function codePointsToText(input: string): { ok: true; value: string } | { ok: false; message: string } {
  const parts = input.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return { ok: true, value: "" };
  try {
    const chars = parts.map((p) => {
      const n = parseInt(p.replace(/^U\+/i, ""), 16);
      if (Number.isNaN(n)) throw new Error("inv");
      return String.fromCodePoint(n);
    });
    return { ok: true, value: chars.join("") };
  } catch {
    return { ok: false, message: "Pontos de código inválidos." };
  }
}
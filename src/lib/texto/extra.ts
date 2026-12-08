import { markdownToHtml } from "@/lib/texto/markdown";

export function shuffleLines(text: string): string {
  const lines = text.split("\n");
  for (let i = lines.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lines[i], lines[j]] = [lines[j]!, lines[i]!];
  }
  return lines.join("\n");
}

export function stripHtmlTags(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent ?? "";
}

export function smartQuotesToStraight(text: string): string {
  return text
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/\u2026/g, "...");
}

const UPSIDE_MAP: Record<string, string> = {
  a: "ɐ",
  b: "q",
  c: "ɔ",
  d: "p",
  e: "ǝ",
  f: "ɟ",
  g: "ƃ",
  h: "ɥ",
  i: "ᴉ",
  j: "ɾ",
  k: "ʞ",
  l: "l",
  m: "ɯ",
  n: "u",
  o: "o",
  p: "d",
  q: "b",
  r: "ɹ",
  s: "s",
  t: "ʇ",
  u: "n",
  v: "ʌ",
  w: "ʍ",
  x: "x",
  y: "ʎ",
  z: "z",
};

export function upsideDownText(text: string): string {
  return [...text]
    .reverse()
    .map((ch) => {
      const lower = ch.toLowerCase();
      const mapped = UPSIDE_MAP[lower];
      if (!mapped) return ch;
      return ch === lower ? mapped : mapped.toUpperCase();
    })
    .join("");
}

export function smallCapsText(text: string): string {
  const small: Record<string, string> = {
    a: "ᴀ",
    b: "ʙ",
    c: "ᴄ",
    d: "ᴅ",
    e: "ᴇ",
    f: "ꜰ",
    g: "ɢ",
    h: "ʜ",
    i: "ɪ",
    j: "ᴊ",
    k: "ᴋ",
    l: "ʟ",
    m: "ᴍ",
    n: "ɴ",
    o: "ᴏ",
    p: "ᴘ",
    q: "ꞯ",
    r: "ʀ",
    s: "ꜱ",
    t: "ᴛ",
    u: "ᴜ",
    v: "ᴠ",
    w: "ᴡ",
    x: "x",
    y: "ʏ",
    z: "ᴢ",
  };
  return [...text]
    .map((ch) => small[ch.toLowerCase()] ?? ch)
    .join("");
}

export function markdownToc(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  for (const line of lines) {
    const m = /^(#{1,6})\s+(.+)$/.exec(line.trim());
    if (!m) continue;
    const level = m[1]!.length;
    const title = m[2]!.replace(/#+$/, "").trim();
    const indent = "  ".repeat(level - 1);
    const anchor = title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\p{L}\p{N}-]/gu, "");
    out.push(`${indent}- [${title}](#${anchor})`);
  }
  return out.join("\n");
}

export function markdownToHtmlSafe(md: string): string {
  return markdownToHtml(md);
}

export function normalizeLineBreaks(text: string, toSpaces: boolean): string {
  const unified = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (!toSpaces) return unified;
  return unified.replace(/\n+/g, " ").trim();
}

export const SYMBOLS_COPY =
  "★ ☆ ✓ ✗ ♥ ♦ ♣ ♠ → ← ↑ ↓ • ° ± × ÷ © ® ™ € £ ¥ ₹ § ¶ † ‡ ∞ ≈ ≠ ≤ ≥ √ ∑ ∏ π Δ Ω α β γ δ λ μ σ ω ✉ ☎ ✂ ✎ ⚠ ⚡ ☀ ☁ ☂ ☃ ♪ ♫";
const BOLD_A = 0x1d400;
const ITALIC_A = 0x1d434;
const BOLD_DIGIT = 0x1d7ce;

function mapLetters(text: string, base: number): string {
  return [...text]
    .map((ch) => {
      const code = ch.codePointAt(0)!;
      if (code >= 65 && code <= 90) return String.fromCodePoint(base + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(base + 26 + (code - 97));
      if (base === BOLD_A && code >= 48 && code <= 57) {
        return String.fromCodePoint(BOLD_DIGIT + (code - 48));
      }
      return ch;
    })
    .join("");
}

export function boldUnicode(text: string): string {
  return mapLetters(text, BOLD_A);
}

export function italicUnicode(text: string): string {
  return mapLetters(text, ITALIC_A);
}

export function bubbleText(text: string): string {
  return [...text]
    .map((ch) => {
      const c = ch.codePointAt(0)!;
      if (c >= 65 && c <= 90) return String.fromCodePoint(0x24b6 + (c - 65));
      if (c >= 97 && c <= 122) return String.fromCodePoint(0x24d0 + (c - 97));
      return ch;
    })
    .join("");
}

export function strikethroughText(text: string): string {
  return [...text].map((ch) => (ch === "\n" ? ch : `${ch}\u0336`)).join("");
}

const FANCY_RANGES =
  /[\u{1d400}-\u{1d7ff}\u24b6-\u24ea\u0336]/gu;

export function fancyToPlain(text: string): string {
  return text.replace(FANCY_RANGES, (ch) => {
    const c = ch.codePointAt(0)!;
    if (c >= 0x1d400 && c <= 0x1d419) return String.fromCharCode(c - 0x1d400 + 65);
    if (c >= 0x1d41a && c <= 0x1d433) return String.fromCharCode(c - 0x1d41a + 97);
    if (c >= 0x1d434 && c <= 0x1d44d) return String.fromCharCode(c - 0x1d434 + 65);
    if (c >= 0x1d44e && c <= 0x1d467) return String.fromCharCode(c - 0x1d44e + 97);
    if (c >= 0x24b6 && c <= 0x24cf) return String.fromCharCode(c - 0x24b6 + 65);
    if (c >= 0x24d0 && c <= 0x24e9) return String.fromCharCode(c - 0x24d0 + 97);
    if (ch === "\u0336") return "";
    return ch;
  });
}

export function rot13(text: string): string {
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
  });
}
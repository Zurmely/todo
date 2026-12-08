function unique(matches: string[]): string[] {
  return [...new Set(matches)];
}

export function extractEmails(text: string): string[] {
  return unique(text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) ?? []);
}

export function extractUrls(text: string): string[] {
  return unique(text.match(/https?:\/\/[^\s<>"']+/g) ?? []);
}

export function extractPhoneNumbers(text: string): string[] {
  return unique(text.match(/(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{2}\)?[\s-]?)?\d{4,5}[\s-]?\d{4}/g) ?? []);
}

export function extractHashtags(text: string): string[] {
  return unique(text.match(/#[\p{L}\p{N}_]+/gu) ?? []);
}

export function extractMentions(text: string): string[] {
  return unique(text.match(/@[\w.]+/g) ?? []);
}

export function extractNumbers(text: string): string[] {
  return unique(text.match(/-?\d+(?:[.,]\d+)*/g) ?? []);
}

export function extractMarkdownLinks(text: string): Array<{ label: string; href: string }> {
  const out: Array<{ label: string; href: string }> = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    out.push({ label: m[1], href: m[2] });
  }
  return out;
}
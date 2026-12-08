export function htmlToPlainMarkdown(html: string): string {
  let t = html;
  t = t.replace(/<br\s*\/?>/gi, "\n");
  t = t.replace(/<\/p>/gi, "\n\n");
  t = t.replace(/<h([1-6])[^>]*>(.*?)<\/h\1>/gi, (_, level, inner) => {
    const hashes = "#".repeat(Number(level));
    return `\n${hashes} ${stripTags(inner).trim()}\n\n`;
  });
  t = t.replace(/<strong[^>]*>(.*?)<\/strong>/gi, "**$1**");
  t = t.replace(/<b[^>]*>(.*?)<\/b>/gi, "**$1**");
  t = t.replace(/<em[^>]*>(.*?)<\/em>/gi, "*$1*");
  t = t.replace(/<i[^>]*>(.*?)<\/i>/gi, "*$1*");
  t = t.replace(/<a[^>]+href="([^"]*)"[^>]*>(.*?)<\/a>/gi, "[$2]($1)");
  t = t.replace(/<li[^>]*>/gi, "- ");
  t = t.replace(/<\/li>/gi, "\n");
  t = stripTags(t);
  return t.replace(/\n{3,}/g, "\n\n").trim();
}

function stripTags(s: string): string {
  return s.replace(/<[^>]+>/g, "");
}

export function formatMarkdown(md: string): string {
  return md.replace(/\r\n/g, "\n").replace(/[ \t]+$/gm, "").trimEnd();
}
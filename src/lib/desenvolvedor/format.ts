export function minifyCss(input: string): string {
  return input
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .trim();
}

export function basicFormatCss(input: string): string {
  return input
    .replace(/\{/g, " {\n  ")
    .replace(/;/g, ";\n  ")
    .replace(/\}/g, "\n}\n")
    .replace(/\n\s+\n/g, "\n")
    .trim();
}

export function minifyHtml(input: string): string {
  return input.replace(/>\s+</g, "><").replace(/\s+/g, " ").trim();
}

export function basicFormatHtml(input: string): string {
  let out = "";
  let depth = 0;
  const tokens = input.replace(/>\s+</g, "><").split(/(?=<)|(?=>)/);
  for (const token of tokens) {
    if (!token) continue;
    if (token.startsWith("</")) {
      depth = Math.max(0, depth - 1);
      out += "\n" + "  ".repeat(depth) + token;
    } else if (token.startsWith("<") && !token.endsWith("/>") && !token.startsWith("<!")) {
      out += "\n" + "  ".repeat(depth) + token;
      if (!/^<(?:meta|link|img|br|hr|input)/i.test(token)) depth++;
    } else {
      out += token.trim();
    }
  }
  return out.trim();
}

export function minifySql(input: string): string {
  return input.replace(/\s+/g, " ").trim();
}

export function basicFormatSql(input: string): string {
  return input
    .replace(/\b(SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|INNER|OUTER|ON|GROUP BY|ORDER BY|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM)\b/gi, "\n$1")
    .trim();
}

export function formatXml(input: string): { ok: true; value: string } | { ok: false; message: string } {
  if (!input.trim()) return { ok: true, value: "" };
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(input, "application/xml");
    const err = doc.querySelector("parsererror");
    if (err) return { ok: false, message: "XML inválido." };
    const serializer = new XMLSerializer();
    const raw = serializer.serializeToString(doc.documentElement);
    return { ok: true, value: prettyXml(raw) };
  } catch {
    return { ok: false, message: "XML inválido." };
  }
}

function prettyXml(xml: string): string {
  let formatted = "";
  let pad = 0;
  xml.replace(/(>)(<)(\/*)/g, "$1\n$2$3")
    .split("\n")
    .forEach((node) => {
      if (node.match(/^<\/\w/)) pad = Math.max(0, pad - 1);
      formatted += "  ".repeat(pad) + node + "\n";
      if (node.match(/^<\w[^>]*[^/]>$/)) pad++;
    });
  return formatted.trim();
}

export function validateXml(input: string): { ok: true } | { ok: false; message: string } {
  const r = formatXml(input);
  if (!r.ok) return r;
  return { ok: true };
}

export function basicYamlFormat(input: string): string {
  return input
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}
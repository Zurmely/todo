import { marked } from "marked";

import { textToPdfDocument } from "./create-from-text";

/** Markdown → texto simples (sem HTML) para PDF local. */
export async function markdownToPdf(markdown: string): Promise<Blob> {
  if (!markdown.trim()) throw new Error("Digite o Markdown.");
  const html = await marked.parse(markdown);
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const text = doc.body.innerText;
  return textToPdfDocument(text);
}
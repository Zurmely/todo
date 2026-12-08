import type { CategoryId } from "@/tools/types";

import { imagensKinds } from "@/tools/imagens/kinds";

import type { ToolSectionId } from "./types";

const CALCULADORA_SLUGS = new Set([
  "calculadora-clt",
  "calculadora-fgts",
  "calculadora-rescisao",
  "calculo-ferias",
  "salario-liquido",
  "simples-nacional",
]);

const PDF_EDIT = new Set([
  "pdf-annotate",
  "pdf-editor",
  "pdf-watermark",
  "pdf-redact",
  "pdf-crop",
  "pdf-rotate",
  "pdf-resize",
  "pdf-add-margins",
  "pdf-header-footer",
  "pdf-add-date",
  "pdf-bates",
  "pdf-flatten",
  "pdf-sign",
  "pdf-page-numbers",
  "pdf-page-size",
]);

const PDF_PAGES = new Set([
  "pdf-merge",
  "pdf-split",
  "pdf-reorder-pages",
  "pdf-delete-pages",
  "pdf-extract-pages",
  "pdf-duplicate-pages",
  "pdf-reverse-pages",
  "pdf-extract-odd-even",
  "pdf-merge-scans",
  "pdf-page-organizer",
  "pdf-booklet",
  "pdf-n-up",
  "pdf-remove-range",
]);

const PDF_PROTECT = new Set([
  "pdf-protect",
  "pdf-unlock",
  "pdf-change-password",
  "pdf-restrict",
  "pdf-remove-metadata",
]);

const PDF_INSPECT = new Set([
  "pdf-viewer",
  "pdf-compare",
  "pdf-structure",
  "pdf-fonts",
  "pdf-color-space",
  "pdf-size-analyzer",
  "pdf-word-counter",
  "pdf-page-counter",
  "pdf-screenshot",
  "pdf-metadata",
  "pdf-attachments",
  "pdf-version",
  "pdf-studio",
  "pdf-presentation",
  "latex-editor",
]);

function pdfSection(slug: string): ToolSectionId {
  if (slug === "pdf-compress") return "comprimir-pdf";
  if (slug.endsWith("-to-pdf") || slug === "latex-editor") return "converter-para-pdf";
  if (slug.startsWith("pdf-to-")) return "converter-do-pdf";
  if (PDF_EDIT.has(slug)) return "editar-pdf";
  if (PDF_PAGES.has(slug)) return "paginas-pdf";
  if (PDF_PROTECT.has(slug)) return "proteger-pdf";
  if (PDF_INSPECT.has(slug)) return "inspecionar-pdf";
  return "inspecionar-pdf";
}

function imagensSection(slug: string): ToolSectionId {
  const entry = imagensKinds[slug];
  const kind = entry?.kind;
  if (slug.startsWith("batch-") || kind === "batch-images" || kind === "batch-compress" || kind === "batch-convert" || kind === "batch-crop" || kind === "batch-resize" || kind === "batch-rotate") {
    return "lote-imagens";
  }
  if (kind?.startsWith("mockup") || kind === "screenshot-studio") return "mockups-imagens";
  if (kind === "effect" || kind === "effects-hub" || kind === "filters-hub") return "efeitos-imagens";
  if (
    kind === "format-pair" ||
    kind === "convert" ||
    kind === "gif-maker" ||
    kind === "images-to-pdf" ||
    kind === "pdf-to-images"
  ) {
    return "converter-imagens";
  }
  if (kind === "compress" || kind === "optimizer") return "comprimir-imagens";
  if (
    kind === "crop" ||
    kind === "resize" ||
    kind === "rotate" ||
    kind === "flip" ||
    kind === "border" ||
    kind === "watermark" ||
    kind === "rounded" ||
    kind === "redact" ||
    kind === "combine" ||
    kind === "split" ||
    kind === "transform" ||
    kind === "remove-bg" ||
    kind === "photo-editor" ||
    kind === "viewer"
  ) {
    return "editar-imagens";
  }
  return "utilidades-imagens";
}

function devSection(slug: string): ToolSectionId {
  if (slug.includes("regex")) return "regex-dev";
  if (slug.endsWith("-case") || slug === "uppercase" || slug === "lowercase" || slug === "title-case" || slug === "sentence-case") {
    return "nomes-dev";
  }
  if (slug.startsWith("git-") || slug === "conventional-commit" || slug === "gitignore-generator" || slug === "github-url-parser") {
    return "git-dev";
  }
  if (slug.startsWith("sql-")) return "sql-dev";
  if (
    slug.includes("base64") ||
    slug.includes("hex-") ||
    slug === "hex-encode" ||
    slug === "hex-decode" ||
    slug.startsWith("url-") ||
    slug === "url-codec" ||
    slug.includes("unicode") ||
    slug.includes("binary") ||
    slug.includes("ascii") ||
    slug.includes("octal") ||
    slug === "rot13" ||
    slug === "morse-code" ||
    slug === "base32-encoder" ||
    slug === "tradutor-codigo-binario" ||
    slug === "number-base-converter" ||
    slug === "code-point-converter"
  ) {
    return "codificar-dev";
  }
  if (slug.includes("hash") || slug === "crc32" || slug === "file-hash") return "hash-dev";
  if (
    slug.includes("formatter") ||
    slug.includes("minifier") ||
    slug === "xml-validator" ||
    slug === "yaml-formatter" ||
    slug === "diff-checker" ||
    slug === "whitespace-visualizer"
  ) {
    return "formatar-dev";
  }
  if (
    slug.includes("http") ||
    slug.startsWith("curl-") ||
    slug.startsWith("fetch-") ||
    slug.startsWith("axios-") ||
    slug.startsWith("httpie-") ||
    slug.startsWith("utm-") ||
    slug === "query-string-builder" ||
    slug === "query-string-parser" ||
    slug === "mime-lookup" ||
    slug === "user-agent-inspector"
  ) {
    return "http-dev";
  }
  if (
    slug.includes("ip-") ||
    slug.includes("cidr") ||
    slug.includes("subnet") ||
    slug.includes("ipv6") ||
    slug === "chmod-calculator"
  ) {
    return "rede-dev";
  }
  if (
    slug.startsWith("css-") ||
    slug.startsWith("html-") ||
    slug === "contrast-checker" ||
    slug === "color-tools" ||
    slug === "viewport-units" ||
    slug === "golden-ratio" ||
    slug === "8px-grid" ||
    slug === "px-rem-converter" ||
    slug === "code-to-image" ||
    slug === "og-image-maker"
  ) {
    return "css-html-dev";
  }
  if (slug.includes("generator") || slug.startsWith("gerador-") || slug.endsWith("-generator") || slug === "nanoid-generator" || slug === "random-string" || slug === "mock-json" || slug === "clamp-generator") {
    return "geradores-dev";
  }
  return "geral-dev";
}

/** Single source of truth for slug → section (used by definitions and the mark generator). */
export function resolveSectionId(categoryId: CategoryId, slug: string): ToolSectionId | undefined {
  if (categoryId === "matematica") {
    return slug.startsWith("area-") ? "areas" : "general";
  }
  if (categoryId === "brasil") {
    if (slug.startsWith("gerador-")) return "geradores";
    if (slug.startsWith("validador-")) return "validadores";
    if (CALCULADORA_SLUGS.has(slug)) return "calculadoras";
    return "consultas";
  }
  if (categoryId === "pdf") return pdfSection(slug);
  if (categoryId === "imagens") return imagensSection(slug);
  if (categoryId === "desenvolvedor") return devSection(slug);
  return undefined;
}
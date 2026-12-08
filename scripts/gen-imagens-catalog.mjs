#!/usr/bin/env node
/**
 * Generates per-tool registry modules and thin island entrypoints for Imagens tools.
 * Run: node scripts/gen-imagens-catalog.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const SLUGS = [
  "add-text-to-image",
  "app-icon-generator",
  "avif-to-jpg",
  "avif-to-png",
  "background-generator",
  "batch-compress",
  "batch-convert",
  "batch-crop",
  "batch-images",
  "batch-resize",
  "batch-rotate",
  "blur-image",
  "bmp-to-png",
  "browser-mockup",
  "circle-crop",
  "color-blindness-simulator",
  "color-extractor",
  "colorize-image",
  "contact-sheet",
  "dpi-calculator",
  "duotone-generator",
  "edge-detection",
  "emboss-image",
  "exif-remover",
  "exif-viewer",
  "favicon-generator",
  "film-grain",
  "gamma-correction",
  "gif-maker",
  "gif-to-png",
  "grayscale-image",
  "halftone-generator",
  "hue-shift",
  "image-border",
  "image-color-blindness",
  "image-combine",
  "image-compare",
  "image-compress",
  "image-convert",
  "image-crop",
  "image-dimensions",
  "image-effects",
  "image-filters",
  "image-flip",
  "image-metadata",
  "image-optimizer",
  "image-palette",
  "image-pixelate",
  "image-redact",
  "image-resize",
  "image-rotate",
  "image-split",
  "images-to-pdf",
  "image-to-ascii",
  "image-to-base64",
  "image-to-ico",
  "image-transform",
  "image-viewer",
  "image-watermark",
  "invert-image",
  "jpg-to-png",
  "jpg-to-webp",
  "laptop-mockup",
  "meme-generator",
  "noise-texture-generator",
  "pdf-to-images",
  "phone-mockup",
  "photo-editor",
  "photo-to-sketch",
  "pixel-art-maker",
  "placeholder-image",
  "png-to-jpg",
  "png-to-webp",
  "posterize-image",
  "remove-background",
  "remove-metadata",
  "remove-white-background",
  "rounded-corners",
  "screenshot-stitch-horizontal",
  "screenshot-stitch-vertical",
  "screenshot-studio",
  "sepia-filter",
  "signature-extractor",
  "sprite-sheet-generator",
  "svg-to-png",
  "sharpen-image",
  "solarize-image",
  "threshold-image",
  "vignette-effect",
  "webcam-photo",
  "webp-to-jpg",
  "webp-to-png",
];

const P0 = new Set([
  "photo-editor",
  "screenshot-studio",
  "image-compress",
  "image-convert",
]);

const P1 = new Set([
  "image-resize",
  "image-crop",
  "image-rotate",
  "image-metadata",
  "remove-metadata",
  "image-optimizer",
  "batch-images",
  "batch-resize",
  "batch-convert",
  "batch-compress",
  "image-viewer",
  "image-filters",
  "image-effects",
  "webp-to-jpg",
  "webp-to-png",
  "png-to-jpg",
  "jpg-to-png",
  "images-to-pdf",
  "pdf-to-images",
  "remove-background",
  "image-watermark",
]);

function kindFor(slug) {
  if (slug === "photo-editor") return "photo-editor";
  if (slug === "screenshot-studio") return "screenshot-studio";
  if (slug === "image-compress") return "compress";
  if (slug === "image-convert") return "convert";
  if (slug === "image-resize") return "resize";
  if (slug === "image-crop" || slug === "circle-crop") return "crop";
  if (slug === "image-rotate") return "rotate";
  if (slug === "image-flip") return "flip";
  if (slug.startsWith("batch-")) return slug;
  if (slug === "svg-to-png") return "convert";
  if (slug === "hue-shift") return "transform";
  if (slug === "meme-generator") return "watermark";
  if (slug === "signature-extractor") return "remove-bg";
  if (slug === "sprite-sheet-generator") return "contact-sheet";
  if (slug.endsWith("-to-png") || slug.endsWith("-to-jpg") || slug.endsWith("-to-webp"))
    return "format-pair";
  if (slug === "images-to-pdf") return "images-to-pdf";
  if (slug === "pdf-to-images") return "pdf-to-images";
  if (slug === "image-metadata") return "metadata";
  if (slug === "remove-metadata" || slug === "exif-remover") return "remove-metadata";
  if (slug === "exif-viewer") return "exif-viewer";
  if (slug === "image-dimensions" || slug === "dpi-calculator") return "dimensions";
  if (slug === "image-viewer") return "viewer";
  if (slug === "image-watermark" || slug === "add-text-to-image") return "watermark";
  if (slug === "image-split") return "split";
  if (slug === "image-combine" || slug.includes("stitch")) return "combine";
  if (slug === "image-compare") return "compare";
  if (slug === "image-palette" || slug === "color-extractor") return "palette";
  if (slug === "image-optimizer") return "optimizer";
  if (slug === "image-filters") return "filters-hub";
  if (slug === "image-effects") return "effects-hub";
  if (slug === "image-transform") return "transform";
  if (slug === "browser-mockup") return "mockup-browser";
  if (slug === "phone-mockup") return "mockup-phone";
  if (slug === "laptop-mockup") return "mockup-laptop";
  if (slug === "placeholder-image") return "placeholder";
  if (slug === "background-generator") return "background";
  if (slug === "webcam-photo") return "webcam";
  if (slug === "image-to-base64") return "base64";
  if (slug === "image-to-ascii") return "ascii";
  if (slug === "image-to-ico" || slug === "app-icon-generator" || slug === "favicon-generator")
    return "ico";
  if (slug === "gif-maker") return "gif-maker";
  if (slug === "gif-to-png") return "gif-to-png";
  if (slug === "image-redact") return "redact";
  if (slug === "blur-image") return "effect";
  if (slug === "remove-background" || slug === "remove-white-background") return "remove-bg";
  if (slug === "image-border") return "border";
  if (slug === "rounded-corners") return "rounded";
  if (slug === "contact-sheet") return "contact-sheet";
  if (slug === "noise-texture-generator") return "noise-texture";
  if (slug === "color-blindness-simulator" || slug === "image-color-blindness")
    return "color-blindness";
  return "effect";
}

const EFFECT_MAP = {
  "blur-image": "blur",
  "grayscale-image": "grayscale",
  "sepia-filter": "sepia",
  "invert-image": "invert",
  "solarize-image": "solarize",
  "emboss-image": "emboss",
  "posterize-image": "posterize",
  "threshold-image": "threshold",
  "vignette-effect": "vignette",
  "film-grain": "film-grain",
  "colorize-image": "colorize",
  "duotone-generator": "duotone",
  "image-pixelate": "pixelate",
  "pixel-art-maker": "pixelate",
  "photo-to-sketch": "sketch",
  "halftone-generator": "halftone",
  "edge-detection": "edge",
  "gamma-correction": "gamma",
  "sharpen-image": "sharpen",
};

function titlePt(slug) {
  const custom = {
    "photo-editor": "Editor de fotos",
    "screenshot-studio": "Estúdio de capturas",
    "image-compress": "Compressor de imagens",
    "image-convert": "Conversor de imagens",
    "image-resize": "Redimensionar imagem",
    "image-crop": "Recortar imagem",
    "image-rotate": "Girar imagem",
    "image-flip": "Espelhar imagem",
    "image-metadata": "Metadados da imagem",
    "remove-metadata": "Remover metadados",
    "images-to-pdf": "Imagens para PDF",
    "pdf-to-images": "PDF para imagens",
    "webp-to-jpg": "WebP para JPG",
    "webp-to-png": "WebP para PNG",
    "png-to-jpg": "PNG para JPG",
    "jpg-to-png": "JPG para PNG",
    "jpg-to-webp": "JPG para WebP",
    "png-to-webp": "PNG para WebP",
    "avif-to-jpg": "AVIF para JPG",
    "avif-to-png": "AVIF para PNG",
    "remove-background": "Remover fundo",
    "remove-white-background": "Remover fundo branco",
    "add-text-to-image": "Adicionar texto na imagem",
    "image-to-base64": "Imagem para Base64",
    "placeholder-image": "Gerador de imagem placeholder",
    "background-generator": "Gerador de fundos",
    "webcam-photo": "Foto pela webcam",
    "gif-maker": "Criador de GIF",
    "exif-viewer": "Visualizador EXIF",
    "exif-remover": "Remover EXIF",
  };
  if (custom[slug]) return custom[slug];
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function priorityFor(slug) {
  if (P0.has(slug)) return "p0";
  if (P1.has(slug)) return "p1";
  return "p2";
}

function slugToExport(slug) {
  return slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function pascalIsland(slug) {
  return slug
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

const toolsDir = path.join(root, "src/tools/imagens");
fs.mkdirSync(toolsDir, { recursive: true });

const registryImports = [];
const registryEntries = [];
const kindEntries = [];

for (const slug of SLUGS) {
  const exportName = slugToExport(slug);
  const kind = kindFor(slug);
  const effect = EFFECT_MAP[slug];
  const title = titlePt(slug);
  const description = `Ajuste e exporte com ${title.toLowerCase()} usando os controles abaixo.`;
  const priority = priorityFor(slug);
  const featured = P0.has(slug) || P1.has(slug);

  const toolPath = path.join(toolsDir, `${slug}.ts`);
  const extra = effect ? `\n  effect: "${effect}",` : "";
  const kindLine = `\n  kind: "${kind}",${extra}`;

  const pascal = pascalIsland(slug);
  const islandDir = path.join(root, "src/components/tools/imagens");
  fs.mkdirSync(islandDir, { recursive: true });
  fs.writeFileSync(
    path.join(islandDir, `${pascal}.tsx`),
    `import { ImagensToolApp } from "./ImagensToolApp";

/** Client island — ${title} */
export default function ${pascal}() {
  return <ImagensToolApp slug="${slug}" />;
}
`,
  );
  fs.writeFileSync(
    toolPath,
    `import { defineImagensTool } from "./define";

export const ${exportName} = defineImagensTool({
  slug: "${slug}",
  title: "${title}",
  description: "${description}",
  priority: "${priority}",
  featured: ${featured},
  fileInput: ${kind !== "placeholder" && kind !== "background" && kind !== "noise-texture"},
  keywords: ["${slug.replace(/-/g, '", "')}"],
  aliases: ["${title.toLowerCase()}"],${kindLine}
  island: () => import("../../components/tools/imagens/${pascal}.tsx"),
});
`,
  );

  registryImports.push(`import { ${exportName} } from "./${slug}";`);
  registryEntries.push(exportName);
  kindEntries.push(
    `  "${slug}": { kind: "${kind}"${effect ? `, effect: "${effect}"` : ""} },`,
  );

}

fs.writeFileSync(
  path.join(toolsDir, "kinds.ts"),
  `import type { ImagensToolKind } from "./define";

export type ImagensKindEntry = {
  kind: ImagensToolKind;
  effect?: string;
};

export const imagensKinds: Record<string, ImagensKindEntry> = {
${kindEntries.join("\n")}
};
`,
);

fs.writeFileSync(
  path.join(toolsDir, "index.ts"),
  `${registryImports.join("\n")}

import type { ToolDefinition } from "../types";

export const imagensTools: ToolDefinition[] = [
  ${registryEntries.join(",\n  ")},
];
`,
);

console.log(`Generated ${SLUGS.length} imagens tools.`);
#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const agentTools = "/home/ubuntu/.cursor/projects/agent-repos-todo/agent-tools";
const pages = [
  "938421e0-0764-4fa3-9f18-7377da0afae3.txt",
  "96f8b398-5960-4490-8373-d90695d2dc15.txt",
  "6c12f563-b1f1-402b-bb96-97ad7a817296.txt",
  "1d6630be-1995-4e92-bdca-d1eb46d54ace.txt",
  "030efe73-ad0c-4aa9-8e93-9d5ca5819dec.txt",
  "64673bdb-deaf-4595-aa3a-99b813b094ec.txt",
  "73b828a9-2318-4e4d-a268-61df4bef3ee4.txt",
];

const catSlug = {
  Brasil: "brasil",
  Imagens: "imagens",
  PDF: "pdf",
  Dados: "dados",
  Desenvolvedor: "desenvolvedor",
  Texto: "texto",
  Design: "design",
  Arquivos: "arquivos",
  Utilidades: "utilidades",
  Negócios: "negocios",
  Social: "social",
  Segurança: "seguranca",
  Mídia: "midia",
  Matemática: "matematica",
};

const nameOverrides = {
  "Password Generator": { category: "seguranca", slug: "password-generator" },
  "ZIP Extractor": { category: "arquivos", slug: "zip-tool" },
  "Archive Browser": { category: "arquivos", slug: "zip-browser" },
  "Color Picker": { category: "design", slug: "color-tools" },
  "SVG Viewer": { category: "design", slug: "svg-tools" },
  "Gerador de senha": { category: "seguranca", slug: "gerador-de-senha" },
  "Gerador de currículo": { category: "negocios", slug: "gerador-de-curriculo" },
  "Gerador de nicks": { category: "social", slug: "gerador-de-nicks" },
  "Quote / Estimate Generator": { category: "negocios", slug: "quote-estimate-generator" },
  "Duplicate File Finder": { category: "arquivos", slug: "duplicate-files" },
};

function toSlug(name) {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function guessPaths(category, slug) {
  const cat = catSlug[category] ?? toSlug(category);
  const paths = [
    path.join(root, "src/tools", cat, `${slug}.ts`),
    path.join(root, "src/tools", cat, `${slug.replace(/-/g, "_")}.ts`),
    path.join(root, "src/tools/pdf/entries", `${slug}.ts`),
  ];
  if (cat === "brasil") {
    paths.push(path.join(root, "src/tools/brasil", `tool_${slug.replace(/-/g, "_")}.ts`));
  }
  return paths;
}

function loadRegistryHints() {
  const titles = new Set();
  const slugs = new Set();
  const nameToSlug = { ...JSON.parse(fs.readFileSync(path.join(root, "scripts/desenvolvedor-slugs.json"), "utf8")) };
  const toolsDir = path.join(root, "src/tools");
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p);
      else if (ent.name.endsWith(".ts") && !["types.ts", "define.ts", "index.ts"].includes(ent.name)) {
        const base = ent.name.replace(/\.ts$/, "");
        slugs.add(base);
        const text = fs.readFileSync(p, "utf8");
        for (const m of text.matchAll(/title:\s*["'`]([^"'`]+)["'`]/g)) titles.add(m[1].toLowerCase());
        for (const m of text.matchAll(/slug:\s*["'`]([^"'`]+)["'`]/g)) slugs.add(m[1]);
        for (const m of text.matchAll(/titleForSlug\([^,]+,\s*["'`]([^"'`]+)["'`]\)/g)) {
          titles.add(m[1].toLowerCase());
          nameToSlug[m[1]] = m[1]; // patched below via slug line
        }
        const slugLine = text.match(/slug:\s*["'`]([^"'`]+)["'`]/);
        const titleLine = text.match(/titleForSlug\([^,]+,\s*["'`]([^"'`]+)["'`]\)/);
        if (slugLine && titleLine) nameToSlug[titleLine[1]] = slugLine[1];
      }
    }
  }
  walk(toolsDir);
  const generated = path.join(root, "src/tools/texto-utilidades.generated.ts");
  if (fs.existsSync(generated)) {
    const text = fs.readFileSync(generated, "utf8");
    for (const m of text.matchAll(/slug:\s*["'`]([^"'`]+)["'`]/g)) slugs.add(m[1]);
    for (const m of text.matchAll(/title:\s*["'`]([^"'`]+)["'`]/g)) titles.add(m[1].toLowerCase());
  }
  for (const file of ["texto-utilidades-catalog.json", "texto-utilidades-catalog-batch2.json"]) {
    const p = path.join(root, "scripts", file);
    if (!fs.existsSync(p)) continue;
    for (const row of JSON.parse(fs.readFileSync(p, "utf8"))) {
      if (row.title && row.slug) nameToSlug[row.title] = row.slug;
    }
  }
  const IMAGENS_NOTION = {
    "Add Border & Frame": "image-border",
    "Add Caption to Image": "add-text-to-image",
    "Add Text to Image": "add-text-to-image",
    "Batch Crop to Ratio": "batch-crop",
    "Black & White Threshold": "threshold-image",
    "Blur & Redact": "image-redact",
    "Color Blindness Check (Image)": "color-blindness-simulator",
    "CSS Pattern Generator": "noise-texture-generator",
    "Duotone Effect": "duotone-generator",
    "Emboss Effect": "emboss-image",
    "Extract PDF Images": "pdf-to-images",
    "GIF Frame Extractor": "gif-to-png",
    "Green Screen Remover": "remove-white-background",
    "Image to ASCII Art": "image-to-ascii",
    "Letter / Emoji Favicon": "favicon-generator",
    "macOS Window Frame": "browser-mockup",
    "Windows Window Frame": "browser-mockup",
    "Mesh Gradient Generator": "background-generator",
    "Palette from Image": "color-extractor",
    "Pattern Generator": "noise-texture-generator",
    "Photo to Pencil Sketch": "photo-to-sketch",
    Pixelate: "image-pixelate",
    "Pixelate Image": "image-pixelate",
    "Remove Solid Background": "remove-white-background",
    "Rotate, Flip & Crop (Batch)": "batch-rotate",
    Solarize: "solarize-image",
    "Stitch Images (Side by Side)": "screenshot-stitch-horizontal",
    "Stitch Screenshots (Vertical)": "screenshot-stitch-vertical",
    Vignette: "vignette-effect",
    "Batch Rotate": "batch-rotate",
  };
  Object.assign(nameToSlug, IMAGENS_NOTION);
  const storeManifests = [
    "/cursor/stores/bc-86cda1a7-a758-48cf-b855-f9b643883ff4/internal/design-dados-arquivos-tools.json",
    "/cursor/stores/bc-86cda1a7-a758-48cf-b855-f9b643883ff4/internal/media-security-negocios-social-tool-manifest.json",
  ];
  for (const mp of storeManifests) {
    if (!fs.existsSync(mp)) continue;
    const arr = JSON.parse(fs.readFileSync(mp, "utf8"));
    for (const row of arr) {
      if (row.Name && row.slug) nameToSlug[row.Name] = row.slug;
    }
  }
  // aliases: ["solarize image"] on imagens tools
  for (const ent of fs.readdirSync(path.join(root, "src/tools/imagens"), { withFileTypes: true })) {
    if (!ent.isFile() || !ent.name.endsWith(".ts")) continue;
    const text = fs.readFileSync(path.join(root, "src/tools/imagens", ent.name), "utf8");
    const slug = text.match(/slug:\s*["'`]([^"'`]+)["'`]/)?.[1];
    const aliasBlock = text.match(/aliases:\s*\[([^\]]+)\]/);
    if (slug && aliasBlock) {
      for (const m of aliasBlock[1].matchAll(/["'`]([^"'`]+)["'`]/g)) {
        nameToSlug[m[1]] = slug;
        nameToSlug[m[1].replace(/\b\w/g, (c) => c.toUpperCase())] = slug;
      }
    }
  }
  const EXTRA_NOTION = {
    Lorem: "gerador-lorem-ipsum",
    "Lorem Ipsum": "gerador-lorem-ipsum",
    "Markdown Formatter": "markdown-formatter",
    "Line Counter": "word-counter",
    "Line Numbers": "word-counter",
    "Paragraph Counter": "word-counter",
    "Sentence Counter": "word-counter",
    "Reverse Lines": "reverse-lines",
    "Remove Duplicate Lines": "unique-lines",
    "Shuffle Lines": "sort-lines-asc",
    "Scientific Calculator": "scientific-calculator-pro",
    "Length Converter": "unit-converter",
    "Unit Converter": "unit-converter",
    "Roman Numeral Converter": "conversor-numeros-romanos",
    "Percentage Calculator": "calculadora-porcentagem",
    "Random Number Generator": "gerador-numeros-aleatorios",
    "Number to Words": "numero-por-extenso",
    "Amount in Words (Cheque Writer)": "amount-in-words",
    "Meu navegador": "browser-info",
    "Browser Info": "browser-info",
    Gerador: "gerador-de-senha",
    "Password Generator": "password-generator",
    "JSON Formatter": "json-formatter",
    "JSON Studio": "json-studio",
    "ZIP Extractor": "zip-tool",
    "Archive Browser": "zip-browser",
    "Markdown TOC Generator": "markdown-toc",
    "Prime Number Checker": "prime-checker",
    "QR Code Scanner": "qr-scanner",
    "Quadratic Equation Solver": "quadratic-solver",
    "Random Color Generator": "random-color",
    "Remove Duplicate Lines": "remove-duplicate-lines",
    "Remover ou trocar quebras de linha": "trocar-quebras-linha",
    "Reverse Lines": "reverse-lines-tool",
    "Running Pace Calculator": "running-pace",
    "Savings Goal Calculator": "savings-goal",
    "Shuffle Lines": "shuffle-lines",
    "Smart Quotes to Straight": "smart-quotes",
    "Split Bill Calculator": "split-bill",
    "Unit Price Comparison": "unit-price-compare",
    "VAT / GST / Sales Tax": "vat-calculator",
    "White / Pink / Brown Noise": "noise-generator",
    "Wi-Fi QR Code": "wifi-qr-code",
    "Working Days Calculator": "working-days",
    "Hue Shift": "hue-shift",
    "Meme Generator": "meme-generator",
    "Signature Extractor": "signature-extractor",
    "Sprite Sheet Generator": "sprite-sheet-generator",
    "SVG to PNG": "svg-to-png",
  };
  Object.assign(nameToSlug, EXTRA_NOTION);
  const batch3 = path.join(root, "scripts/texto-utilidades-catalog-batch3.json");
  if (fs.existsSync(batch3)) {
    for (const row of JSON.parse(fs.readFileSync(batch3, "utf8"))) {
      if (row.title && row.slug) nameToSlug[row.title] = row.slug;
    }
  }
  return { titles, slugs, nameToSlug };
}

let all = [];
for (const f of pages) {
  const j = JSON.parse(fs.readFileSync(path.join(agentTools, f), "utf8"));
  all.push(...j.results);
}

const remaining = all.filter(
  (r) => r.Type === "Tool" && (r.Status === "Not started" || r.Status === "In progress"),
);

const { titles, slugs, nameToSlug } = loadRegistryHints();

function isImplemented(row) {
  const ov = nameOverrides[row.Name];
  const slug = ov?.slug ?? nameToSlug[row.Name] ?? toSlug(row.Name);
  if (titles.has(row.Name.toLowerCase())) return true;
  if (slugs.has(slug)) return true;
  for (const p of guessPaths(row.Category, slug)) {
    if (fs.existsSync(p)) return true;
  }
  return false;
}

const inventory = remaining.map((r) => ({
  name: r.Name,
  category: r.Category,
  priority: r.Priority,
  status: r.Status,
  source: r.Source,
  url: r.url,
  guessedSlug: nameOverrides[r.Name]?.slug ?? nameToSlug[r.Name] ?? toSlug(r.Name),
  inRegistry: isImplemented(r),
}));

const missing = inventory.filter((i) => !i.inRegistry);
console.log(JSON.stringify({ totalRemaining: inventory.length, missing: missing.length, sampleMissing: missing.slice(0, 30) }, null, 2));

const outStore =
  "/cursor/stores/bc-86cda1a7-a758-48cf-b855-f9b643883ff4/internal/remaining-tool-cards.json";
fs.writeFileSync(outStore, JSON.stringify(inventory, null, 2) + "\n");
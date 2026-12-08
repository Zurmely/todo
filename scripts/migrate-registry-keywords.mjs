/**
 * Normaliza keywords no registry: remove tags iguais ao título ou slug (sem acento).
 * Uso: node scripts/migrate-registry-keywords.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const TOOLS_DIR = path.join(ROOT, "src/tools");

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function stripKeywords({ slug, title, keywords }) {
  const blocked = new Set([normalize(title), normalize(slug)]);
  const seen = new Set();
  const out = [];
  for (const raw of keywords) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const key = normalize(trimmed);
    if (blocked.has(key) || seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
  }
  return out;
}

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (
      entry.name.endsWith(".ts") &&
      !["index.ts", "types.ts", "define.ts", "shared.ts", "bundle.ts"].includes(entry.name)
    ) {
      acc.push(full);
    }
  }
  return acc;
}

function formatKeywords(keywords) {
  if (keywords.length === 0) return "keywords: []";
  if (keywords.length <= 3) {
    return `keywords: [${keywords.map((k) => `"${k}"`).join(", ")}]`;
  }
  const lines = keywords.map((k) => `    "${k}",`);
  return `keywords: [\n${lines.join("\n")}\n  ]`;
}

let changed = 0;
for (const file of walk(TOOLS_DIR)) {
  const content = fs.readFileSync(file, "utf8");
  if (!content.includes("defineTool")) continue;

  const slug = content.match(/slug:\s*["']([^"']+)["']/)?.[1];
  const title = content.match(/title:\s*["']([^"']+)["']/)?.[1];
  const kwBlock = content.match(/keywords:\s*\[([\s\S]*?)\]/);
  if (!slug || !title || !kwBlock) continue;

  const keywords = [...kwBlock[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1]);
  const next = stripKeywords({ slug, title, keywords });
  if (JSON.stringify(keywords) === JSON.stringify(next)) continue;

  const formatted = formatKeywords(next);
  const updated = content.replace(/keywords:\s*\[[\s\S]*?\]/, formatted);
  fs.writeFileSync(file, updated);
  changed += 1;
}

console.log(`Atualizou keywords em ${changed} arquivos.`);
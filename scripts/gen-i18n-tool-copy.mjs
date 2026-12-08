/**
 * Writes per-category tool dictionaries from registry files (Portuguese source).
 * Other locales fall back to these files until an overlay exists.
 *
 * Run: node scripts/gen-i18n-tool-copy.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const TOOLS = path.join(ROOT, "src/tools");
const OUT = path.join(ROOT, "src/lib/i18n/messages/pt/tools");

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) acc.push(full);
  }
  return acc;
}

const skip = new Set([
  "index.ts",
  "types.ts",
  "define.ts",
  "shared.ts",
  "host-map.tsx",
]);

const files = walk(TOOLS).filter((file) => !skip.has(path.basename(file)));

/** @type {Record<string, Record<string, { title: string, description: string }>>} */
const byCategory = {};

for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  // Multiple tools per generated file
  const blocks = src.split(/export const /).slice(1);
  const chunks = blocks.length ? blocks : [src];
  for (const chunk of chunks) {
    const match = chunk.match(
      /slug:\s*"([^"]+)"[\s\S]{0,400}?category:\s*"([^"]+)"[\s\S]{0,400}?title:\s*"((?:\\.|[^"\\])*)"[\s\S]{0,800}?description:\s*"((?:\\.|[^"\\])*)"/,
    );
    if (!match) continue;
    const [, slug, category, title, description] = match;
    byCategory[category] ??= {};
    byCategory[category][slug] = {
      title: title.replaceAll('\\"', '"'),
      description: description.replaceAll('\\"', '"'),
    };
  }
}

fs.mkdirSync(OUT, { recursive: true });
for (const [category, tools] of Object.entries(byCategory)) {
  const ordered = Object.fromEntries(
    Object.entries(tools).sort(([a], [b]) => a.localeCompare(b)),
  );
  fs.writeFileSync(
    path.join(OUT, `${category}.json`),
    `${JSON.stringify(ordered, null, 2)}\n`,
  );
}

const total = Object.values(byCategory).reduce((n, map) => n + Object.keys(map).length, 0);
console.log(`Wrote ${Object.keys(byCategory).length} category files, ${total} tools → ${OUT}`);

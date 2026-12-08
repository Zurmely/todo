#!/usr/bin/env node
/** Merge JSON arrays from stdin chunks into notion-tools.json */
import fs from "node:fs";
const out = process.argv[2] || "scripts/notion-all-tools.json";
const chunks = [];
for (;;) {
  try {
    const line = fs.readFileSync(0, "utf8");
    if (line) chunks.push(...JSON.parse(line));
  } catch {
    break;
  }
}
// noop placeholder - manual merge via append script
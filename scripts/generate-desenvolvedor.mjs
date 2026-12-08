import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const toolsJson = JSON.parse(
  fs.readFileSync(path.join(import.meta.dirname, "desenvolvedor-notion-tools.json"), "utf8"),
);
const slugMap = JSON.parse(
  fs.readFileSync(path.join(import.meta.dirname, "desenvolvedor-slugs.json"), "utf8"),
);

function cleanName(name) {
  return name
    .replace(/\[dot\.case\]\([^)]*\)/gi, "dot.case")
    .replace(/\\_/g, "_")
    .replace(/\(http:\/\/[^)]*\)/g, "")
    .trim();
}

function toPascal(slug) {
  let name = slug
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
  if (!/^[A-Za-z_$]/.test(name)) name = `Tool${name}`;
  return name.replace(/[^A-Za-z0-9_$]/g, "");
}

function priorityMap(p) {
  if (p === "P0 Launch") return "p0";
  if (p === "P1 Core") return "p1";
  if (p === "P2 Parity") return "p2";
  return "p3";
}

function sourceMap(s) {
  if (s === "Jellykit") return "jellykit";
  if (s === "4Devs") return "4devs";
  if (s === "Brasil extra") return "brasil-extra";
  return "base";
}

const registryDir = path.join(root, "src/tools/desenvolvedor");
const islandDir = path.join(root, "src/components/tools/desenvolvedor/islands");
fs.mkdirSync(registryDir, { recursive: true });
fs.mkdirSync(islandDir, { recursive: true });

const exports = [];
const usedSlugs = new Set();

for (const tool of toolsJson) {
  const name = cleanName(tool.name);
  let slug = slugMap[name] ?? slugMap[tool.name];
  if (!slug) {
    slug = name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
  if (usedSlugs.has(slug)) {
    slug = `${slug}-${usedSlugs.size}`;
  }
  usedSlugs.add(slug);

  const varName = toPascal(slug).replace(/[^A-Za-z0-9]/g, "");
  const islandFile = `${varName}.tsx`;
  const registryFile = `${slug}.ts`;

  const islandPath = path.join(islandDir, islandFile);
  fs.writeFileSync(
    islandPath,
    `import { DevTool } from "@/components/tools/desenvolvedor/DevTool";

export default function ${varName}() {
  return <DevTool slug=${JSON.stringify(slug)} />;
}
`,
  );

  const registryPath = path.join(registryDir, registryFile);
  fs.writeFileSync(
    registryPath,
    `import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const ${varName.replace(/^[0-9]/, "_")} = defineTool({
  slug: ${JSON.stringify(slug)},
  category: "desenvolvedor",
  title: titleForSlug(${JSON.stringify(slug)}, ${JSON.stringify(name)}),
  description: descriptionForSlug(${JSON.stringify(slug)}, ${JSON.stringify(name)}),
  keywords: keywordsForSlug(${JSON.stringify(slug)}, ${JSON.stringify(name)}),
  source: ${JSON.stringify(sourceMap(tool.source))},
  priority: ${JSON.stringify(priorityMap(tool.priority))},
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: ${tool.priority === "P0 Launch" ? "true" : "false"},
  island: () => import("@/components/tools/desenvolvedor/islands/${islandFile.replace(".tsx", "")}"),
});
`,
  );

  exports.push({ varName: varName.replace(/^[0-9]/, "_"), registryFile: registryFile.replace(/\.ts$/, "") });
}

const bundlePath = path.join(registryDir, "bundle.ts");
fs.writeFileSync(
  bundlePath,
  `${exports.map((e) => `import { ${e.varName} } from "./${e.registryFile}";`).join("\n")}

export const desenvolvedorTools = [
${exports.map((e) => `  ${e.varName},`).join("\n")}
];
`,
);

const indexTools = path.join(root, "src/tools/index.ts");
let indexSrc = fs.readFileSync(indexTools, "utf8");
indexSrc = indexSrc.replace(
  /^import \{ desenvolvedorTools \} from "\.\/desenvolvedor\/bundle";\n+/m,
  "",
);
if (!indexSrc.includes('from "./desenvolvedor/bundle"')) {
  indexSrc = `import { desenvolvedorTools } from "./desenvolvedor/bundle";\n\n${indexSrc}`;
}
indexSrc = indexSrc.replace(
  /export const tools: ToolDefinition\[\] = (\[\]|[^\n]+);/,
  "export const tools: ToolDefinition[] = [...desenvolvedorTools];",
);
fs.writeFileSync(indexTools, indexSrc);

console.log(`Generated ${exports.length} desenvolvedor tools.`);
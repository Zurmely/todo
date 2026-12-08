#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

function loadMergedCatalog() {
  const files = [
    "texto-utilidades-catalog.json",
    "texto-utilidades-catalog-batch2.json",
    "texto-utilidades-catalog-batch3.json",
  ];
  const catalog = [];
  const seen = new Set();
  for (const file of files) {
    const full = path.join(import.meta.dirname, file);
    if (!fs.existsSync(full)) continue;
    const rows = JSON.parse(fs.readFileSync(full, "utf8"));
    for (const tool of rows) {
      const key = `${tool.category}/${tool.slug}`;
      if (seen.has(key)) continue;
      seen.add(key);
      catalog.push(tool);
    }
  }
  return catalog;
}

const catalog = loadMergedCatalog();

function pascal(slug) {
  return slug
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

const registryImports = [];
const registryEntries = [];

for (const tool of catalog) {
  const exportName = pascal(tool.slug).replace(/[^a-zA-Z0-9_]/g, "_");
  const islandDir = path.join(root, "src/components/tools", tool.category);
  const islandFile = path.join(islandDir, `${pascal(tool.slug)}.tsx`);
  const registryFile = path.join(root, "src/tools", tool.category, `${tool.slug}.ts`);

  fs.mkdirSync(islandDir, { recursive: true });
  fs.mkdirSync(path.dirname(registryFile), { recursive: true });

  if (tool.island) {
    fs.writeFileSync(
      islandFile,
      `import Island from "@/components/tools/islands/${tool.island}";
export default Island;
`,
    );
  } else if (tool.handler) {
    fs.writeFileSync(
      islandFile,
      `import { createConfiguredTool } from "@/components/tools/islands/createConfiguredTool";
export default createConfiguredTool(${JSON.stringify(tool.handler)});
`,
    );
  }

  const categoriaDep = tool.categoryCategoria ? `, ${JSON.stringify(tool.categoryCategoria)}` : "";
  fs.writeFileSync(
    registryFile,
    `import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ${exportName}: ToolDefinition = defineTool({
  slug: ${JSON.stringify(tool.slug)},
  category: ${JSON.stringify(tool.category)},
  title: ${JSON.stringify(tool.title)},
  description: ${JSON.stringify(tool.description)},
  keywords: ${JSON.stringify(tool.keywords)},
  source: ${JSON.stringify(tool.source)},
  priority: ${JSON.stringify(tool.priority)},
  dependsOn: [...STANDARD_DEPENDS_ON${categoriaDep}],
  featured: ${tool.featured ? "true" : "false"},
  island: () => import("@/components/tools/${tool.category}/${pascal(tool.slug)}.tsx"),
});
`,
  );

  registryImports.push(`import { ${exportName} } from "./${tool.category}/${tool.slug}";`);
  registryEntries.push(exportName);
}

fs.writeFileSync(
  path.join(root, "src/tools/texto-utilidades.generated.ts"),
  `${registryImports.join("\n")}

import type { ToolDefinition } from "./types";

export const textoUtilidadesTools: ToolDefinition[] = [
  ${registryEntries.join(",\n  ")},
];
`,
);

console.log(`Generated ${catalog.length} tools`);
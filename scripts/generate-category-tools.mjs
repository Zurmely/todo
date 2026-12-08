import fs from "node:fs";
import path from "node:path";

const inventoryPath =
  process.argv[2] ??
  "/cursor/stores/bc-86cda1a7-a758-48cf-b855-f9b643883ff4/internal/design-dados-arquivos-tools.json";

const extra = [
  {
    Name: "Color Picker",
    Category: "Design",
    Priority: "P0 Launch",
    slug: "color-tools",
  },
];

const inventory = [...JSON.parse(fs.readFileSync(inventoryPath, "utf8")), ...extra];

const catMap = { Design: "design", Dados: "dados", Arquivos: "arquivos" };
const priMap = {
  "P0 Launch": "p0",
  "P1 Core": "p1",
  "P2 Parity": "p2",
  "P3 Stretch": "p3",
};

const dependsOnBase = [
  "Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages",
  "Foundation: Design system",
  "Foundation: shadcn/ui no Astro + React islands",
  "Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)",
  "Foundation: i18n pt-BR",
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta",
  "Platform: Busca de ferramentas",
];

const ptTitles = {
  "Color Picker": "Seletor de cores",
  "Gradient Generator": "Gerador de gradientes",
  "CSV Studio": "Estúdio CSV",
  "File Inspector": "Inspetor de arquivos",
  "JSON Formatter": "Formatador JSON",
  "JSON Studio": "Estúdio JSON",
  "SVG Viewer": "Visualizador SVG",
  "ZIP Extractor": "Extrator ZIP",
};

function titlePt(name) {
  return ptTitles[name] ?? name;
}

function slugToPascal(slug) {
  return slug
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

function safeExportName(exportName) {
  return /^\d/.test(exportName) ? `_${exportName}` : exportName;
}

function islandTsx(category, slug, exportName) {
  if (category === "design" && slug === "color-tools")
    return `export { default } from "@/components/tools/design/ColorTools";\n`;
  if (category === "design" && slug === "gradient-generator")
    return `export { default } from "@/components/tools/design/GradientGenerator";\n`;
  if (category === "design")
    return `import DesignToolHost from "@/components/tools/design/DesignToolHost";\n\nexport default function ${exportName}() {\n  return <DesignToolHost variant="${slug}" />;\n}\n`;
  if (category === "dados" && slug === "csv-studio")
    return `export { default } from "@/components/tools/dados/CsvStudio";\n`;
  if (category === "dados")
    return `import DataToolHost from "@/components/tools/dados/DataToolHost";\n\nexport default function ${exportName}() {\n  return <DataToolHost variant="${slug}" />;\n}\n`;
  if (category === "arquivos" && slug === "file-inspector")
    return `export { default } from "@/components/tools/arquivos/FileInspector";\n`;
  return `import ArquivosToolHost from "@/components/tools/arquivos/ArquivosToolHost";\n\nexport default function ${exportName}() {\n  return <ArquivosToolHost variant="${slug}" />;\n}\n`;
}

const root = path.resolve("src/tools");
const compRoot = path.resolve("src/components/tools");
const registryImports = [];
const registryExports = [];

for (const row of inventory) {
  const category = catMap[row.Category];
  if (!category) continue;
  const slug = row.slug;
  const exportName = slugToPascal(slug);
  const constName = safeExportName(exportName);
  const toolDir = path.join(root, category);
  fs.mkdirSync(toolDir, { recursive: true });
  const featured = row.Priority === "P0 Launch" ? "\n  featured: true," : "";
  const needsFile =
    category === "arquivos" ||
    slug.includes("csv") ||
    slug === "json-studio" ||
    slug === "csv-studio";
  const fileInput = needsFile ? "\n  fileInput: true," : "";
  const depends = [...dependsOnBase, `Categoria: ${row.Category}`];
  if (needsFile) depends.push("Platform: Helpers de arquivo no cliente");
  const desc = `${titlePt(row.Name)} no navegador. Seus arquivos não são enviados a um servidor.`;
  const registry = `import { defineTool } from "../define";

export const ${constName} = defineTool({
  slug: "${slug}",
  category: "${category}",
  title: "${titlePt(row.Name)}",
  description: "${desc}",
  keywords: ${JSON.stringify(slug.split("-"))},
  source: "jellykit",
  priority: "${priMap[row.Priority] ?? "p2"}",${featured}${fileInput}
  dependsOn: ${JSON.stringify(depends)},
  island: () => import("@/components/tools/${category}/${exportName}"),
});
`;
  fs.writeFileSync(path.join(toolDir, `${slug}.ts`), registry);
  registryImports.push(`import { ${constName} } from "./${category}/${slug}";`);
  registryExports.push(constName);

  const compDir = path.join(compRoot, category);
  fs.mkdirSync(compDir, { recursive: true });
  const dedicated = new Set([
    "design/color-tools",
    "design/gradient-generator",
    "dados/csv-studio",
    "arquivos/file-inspector",
  ]);
  if (!dedicated.has(`${category}/${slug}`)) {
    fs.writeFileSync(path.join(compDir, `${exportName}.tsx`), islandTsx(category, slug, exportName));
  }
}

const indexBody = `import type { CategoryId, ToolDefinition } from "./types";

export type { CategoryId, Priority, ToolDefinition, ToolSource } from "./types";
export { defineTool } from "./define";

${registryImports.join("\n")}

export const tools: ToolDefinition[] = [
  ${registryExports.join(",\n  ")},
];

const seen = new Set<string>();
for (const tool of tools) {
  const key = \`\${tool.category}/\${tool.slug}\`;
  if (seen.has(key)) {
    throw new Error(\`Duplicate tool registry entry: \${key}\`);
  }
  seen.add(key);
}

export function getTool(
  category: string,
  slug: string,
): ToolDefinition | undefined {
  return tools.find((tool) => tool.category === category && tool.slug === slug);
}

export function toolsIn(category: CategoryId): ToolDefinition[] {
  return tools.filter((tool) => tool.category === category);
}

export function featuredTools(): ToolDefinition[] {
  const featured = tools.filter((tool) => tool.featured);
  if (featured.length > 0) return featured;
  return tools.filter((tool) => tool.priority === "p0");
}

export function toolPath(tool: Pick<ToolDefinition, "category" | "slug">): string {
  return \`/\${tool.category}/\${tool.slug}\`;
}
`;

fs.writeFileSync(path.join(root, "index.ts"), indexBody);
console.log(`Generated ${registryExports.length} tools`);
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const manifestPath =
  process.env.MANIFEST ??
  "/cursor/stores/bc-86cda1a7-a758-48cf-b855-f9b643883ff4/internal/media-security-negocios-social-tool-manifest.json";

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

const categoryId = {
  Mídia: "midia",
  Segurança: "seguranca",
  Negócios: "negocios",
  Social: "social",
};

const priorityMap = {
  "P0 Launch": "p0",
  "P1 Core": "p1",
  "P2 Parity": "p2",
  "P3 Stretch": "p3",
};

const sourceMap = {
  jellykit: "jellykit",
  "4devs": "4devs",
  base: "base",
  "brasil extra": "brasil-extra",
};

const titlesPt = {
  "invoice-generator": "Gerador de fatura",
  "receipt-generator": "Gerador de recibo",
  "password-generator": "Gerador de senha forte",
  "social-image-maker": "Criador de imagem para redes sociais",
  "gerador-de-senha": "Gerador de senha",
  "gerador-de-curriculo": "Gerador de currículo",
  "gerador-de-nicks": "Gerador de nicks",
};

const componentMap = {
  "password-generator": { component: "PasswordGeneratorTool", props: "" },
  "gerador-de-senha": { component: "PasswordGeneratorTool", props: "" },
  "pin-generator": { component: "PasswordGeneratorTool", props: 'variant="pin"' },
  "passphrase-generator": {
    component: "PasswordGeneratorTool",
    props: 'variant="passphrase"',
  },
  "random-hex-generator": {
    component: "PasswordGeneratorTool",
    props: 'variant="hex"',
  },
  "random-base64-key-generator": {
    component: "PasswordGeneratorTool",
    props: 'variant="base64"',
  },
  "codificar-md5": { component: "HashTool", props: 'algorithm="md5"' },
  "codificar-sha1": { component: "HashTool", props: 'algorithm="sha1"' },
  "exif-viewer": { component: "ExifTool", props: 'mode="view"' },
  "exif-remover": { component: "ExifTool", props: 'mode="remove"' },
  "token-inspector": { component: "TokenInspectorTool", props: "" },
};

const calculatorSlugs = new Set(Object.keys(JSON.parse(`{
  "cpc-calculator":1,"cpm-calculator":1,"ctr-calculator":1,"roas-calculator":1,
  "conversion-rate-calculator":1,"commission-calculator":1,"markup-calculator":1,
  "profit-margin-calculator":1,"revenue-calculator":1,"break-even-calculator":1
}`)));

const documentMap = {
  "invoice-generator": "invoice",
  "receipt-generator": "receipt",
  "quote-estimate-generator": "quote",
  "credit-note": "credit-note",
  "proforma-invoice": "proforma",
  "purchase-order-generator": "purchase-order",
  "packing-slip": "packing-slip",
  "expense-report": "expense-report",
  "simple-bill-generator": "simple-bill",
  "timesheet-to-invoice": "timesheet-invoice",
};

const socialTextMap = {
  "social-character-counter": "character-counter",
  "caption-formatter": "caption",
  "hashtag-formatter": "hashtag",
  "line-break-formatter": "line-break",
  "thread-splitter": "thread-split",
  "gerador-de-nicks": "nicks",
};

const socialImageSlugs = new Set([
  "social-image-maker",
  "social-image-resizer",
  "profile-picture-maker",
  "instagram-post-10801080",
  "instagram-story-10801920",
  "linkedin-banner-1584396",
  "linkedin-post-1200627",
  "x-twitter-header-1500500",
  "x-twitter-post-image-1600900",
  "youtube-banner-25601440",
  "youtube-thumbnail-1280720",
]);

const mediaAudio = new Set([
  "audio-inspector",
  "audio-trimmer",
  "audio-joiner",
  "audio-fade-in-out",
  "audio-to-wav-converter",
  "audio-spectrogram",
  "change-audio-speed",
  "change-audio-volume",
  "change-tempo-keep-pitch",
  "normalize-audio",
  "pitch-shifter",
  "remove-silence",
  "reverse-audio",
  "stereo-mono",
  "waveform-viewer",
]);

const mediaVideo = new Set([
  "trim-video",
  "video-frame-extractor",
  "compress-video",
  "crop-video",
  "resize-video",
  "rotate-flip-video",
  "change-video-speed",
  "extract-audio-from-video",
  "remove-audio-from-video",
  "video-metadata",
  "video-thumbnails",
  "video-to-gif",
  "video-converter-webm-mp4",
  "images-to-gif",
]);

const mediaTone = new Set([
  "binaural-beats",
  "dtmf-tone-generator",
  "frequency-sweep",
]);

const mediaRecord = new Set([
  "voice-recorder",
  "webcam-recorder",
  "screen-recorder",
]);

function pascalCase(slug) {
  return slug
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

function exportName(slug) {
  const pascal = pascalCase(slug);
  return `${pascal.charAt(0).toLowerCase()}${pascal.slice(1)}Tool`;
}

function resolveComponent(slug) {
  if (componentMap[slug]) return componentMap[slug];
  if (calculatorSlugs.has(slug)) {
    return {
      component: "BusinessCalculatorTool",
      props: `calcId="${slug}"`,
    };
  }
  if (documentMap[slug]) {
    return {
      component: "BusinessDocumentTool",
      props: `docKind="${documentMap[slug]}"`,
    };
  }
  if (slug === "gerador-de-curriculo") {
    return { component: "GeradorCurriculoTool", props: "" };
  }
  if (socialTextMap[slug]) {
    return {
      component: "SocialTextTool",
      props: `mode="${socialTextMap[slug]}"`,
    };
  }
  if (socialImageSlugs.has(slug)) {
    return { component: "SocialImageTool", props: `presetSlug="${slug}"` };
  }
  if (mediaAudio.has(slug)) {
    return { component: "MediaAudioTool", props: `operation="${slug}"` };
  }
  if (mediaVideo.has(slug)) {
    return { component: "MediaVideoTool", props: `operation="${slug}"` };
  }
  if (mediaTone.has(slug)) {
    return { component: "MediaToneTool", props: `operation="${slug}"` };
  }
  if (mediaRecord.has(slug)) {
    return { component: "MediaRecorderTool", props: `mode="${slug}"` };
  }
  return { component: "PlaceholderTool", props: `toolSlug="${slug}"` };
}

const BASE_DEPENDS = [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta",
];

const imports = [];
const registryEntries = [];

for (const tool of manifest) {
  const slug = tool.suggestedSlug;
  const category = categoryId[tool.category];
  const { component, props } = resolveComponent(slug);
  const pascal = pascalCase(slug);
  const title = titlesPt[slug] ?? tool.name;
  const description = `${title}: processamento 100% no navegador, sem enviar dados a servidores.`;
  const priority = priorityMap[tool.priority] ?? "p2";
  const source = sourceMap[tool.source?.toLowerCase?.()] ?? "jellykit";
  const featured = priority === "p0";

  const toolDir = path.join(root, "src/tools", category);
  const islandDir = path.join(root, "src/components/tools", category);
  fs.mkdirSync(toolDir, { recursive: true });
  fs.mkdirSync(islandDir, { recursive: true });

  const registryFile = path.join(toolDir, `${slug}.ts`);
  const islandFile = path.join(islandDir, `${pascal}.tsx`);

  const toolExport = exportName(slug);

  fs.writeFileSync(
    registryFile,
    `import { defineTool } from "../define";

export const ${toolExport} = defineTool({
  slug: "${slug}",
  category: "${category}",
  title: ${JSON.stringify(title)},
  description: ${JSON.stringify(description)},
  keywords: ${JSON.stringify([slug, category, "ferramenta", "pt-BR"])},
  source: "${source}",
  priority: "${priority}",
  dependsOn: ${JSON.stringify(BASE_DEPENDS, null, 2)},
  featured: ${featured},
  aliases: ${JSON.stringify([tool.name])},
  island: () => import("@/components/tools/ToolHost"),
});
`,
  );

  imports.push(`import { ${toolExport} } from "./${category}/${slug}";`);
  registryEntries.push(toolExport);
}

const indexPath = path.join(root, "src/tools/index.ts");
const indexBody = `${imports.join("\n")}

import type { CategoryId, ToolDefinition } from "./types";

export type { CategoryId, Priority, ToolDefinition, ToolSource } from "./types";
export { defineTool } from "./define";

export const tools: ToolDefinition[] = [
  ${registryEntries.join(",\n  ")}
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

fs.writeFileSync(indexPath, indexBody);
console.log(`Scaffolded ${manifest.length} tools`);
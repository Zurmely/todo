import { defineTool } from "../define";
import type { ToolDefinition } from "../types";

export type ImagensToolKind =
  | "photo-editor"
  | "screenshot-studio"
  | "compress"
  | "convert"
  | "resize"
  | "crop"
  | "rotate"
  | "flip"
  | "batch-compress"
  | "batch-convert"
  | "batch-resize"
  | "batch-rotate"
  | "batch-crop"
  | "batch-images"
  | "format-pair"
  | "images-to-pdf"
  | "pdf-to-images"
  | "metadata"
  | "remove-metadata"
  | "exif-viewer"
  | "dimensions"
  | "viewer"
  | "watermark"
  | "split"
  | "combine"
  | "compare"
  | "palette"
  | "optimizer"
  | "filters-hub"
  | "effects-hub"
  | "transform"
  | "mockup-browser"
  | "mockup-phone"
  | "mockup-laptop"
  | "placeholder"
  | "background"
  | "webcam"
  | "base64"
  | "ascii"
  | "ico"
  | "gif-maker"
  | "gif-to-png"
  | "redact"
  | "remove-bg"
  | "border"
  | "rounded"
  | "contact-sheet"
  | "noise-texture"
  | "color-blindness"
  | "effect";

export type ImagensToolMeta = {
  kind: ImagensToolKind;
  effect?: string;
};

export const IMAGENS_DEPENDS = [
  "Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages",
  "Foundation: Design system",
  "Foundation: shadcn/ui no Astro + React islands",
  "Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)",
  "Foundation: i18n pt-BR",
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta",
  "Platform: Busca de ferramentas",
  "Categoria: Imagens",
  "Platform: Helpers de arquivo no cliente",
  "Platform: Arquivos recentes locais",
] as const;

type ImagensToolInput = Omit<
  ToolDefinition,
  "category" | "source" | "dependsOn"
> &
  ImagensToolMeta;

export function defineImagensTool(definition: ImagensToolInput): ToolDefinition {
  const { kind: _k, effect: _e, ...rest } = definition;
  void _k;
  void _e;
  return defineTool({
    ...rest,
    category: "imagens",
    source: "jellykit",
    dependsOn: [...IMAGENS_DEPENDS],
  });
}
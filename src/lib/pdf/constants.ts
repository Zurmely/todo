import type { Priority } from "@/tools/types";

export const PDF_ACCEPT = "application/pdf,.pdf";

export const PDF_DEPENDS_ON = [
  "Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages",
  "Foundation: Design system",
  "Foundation: shadcn/ui no Astro + React islands",
  "Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)",
  "Foundation: i18n pt-BR",
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta",
  "Platform: Busca de ferramentas",
  "Categoria: PDF",
  "Platform: Helpers de arquivo no cliente",
  "Platform: Arquivos recentes locais",
] as const;

export const PAGE_SIZE_PTS = {
  A4: [595.28, 841.89] as const,
  Letter: [612, 792] as const,
  A3: [841.89, 1190.55] as const,
  A5: [419.53, 595.28] as const,
  Legal: [612, 1008] as const,
} as const;

export type PageSizeName = keyof typeof PAGE_SIZE_PTS;

export function priorityFromNotion(priority: "P0 Launch" | "P1 Core" | "P2 Parity"): Priority {
  if (priority === "P0 Launch") return "p0";
  if (priority === "P1 Core") return "p1";
  return "p2";
}
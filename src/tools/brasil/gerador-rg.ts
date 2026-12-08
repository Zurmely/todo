import { defineTool } from "../define";

export const tool_gerador_rg = defineTool({
  slug: "gerador-rg",
  category: "brasil",
  title: "Gerador de RG",
  description: "Gere números de RG com formato e checksum para cenários de teste de cadastro.",
  keywords: ["rg","identidade","documento","checksum","teste"],
  source: "4devs",
  priority: "p0",
  dependsOn: [
    "Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages",
    "Foundation: Design system",
    "Foundation: shadcn/ui no Astro + React islands",
    "Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)",
    "Foundation: i18n pt-BR",
    "Platform: App shell",
    "Platform: Tool registry",
    "Platform: Template de página de ferramenta",
    "Platform: Busca de ferramentas",
    "Categoria: Brasil"
  ],
  featured: true,
  island: () => import("../../components/tools/brasil/GeradorRg"),
});

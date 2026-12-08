import { defineTool } from "../define";

export const tool_gerador_inscricao_estadual = defineTool({
  slug: "gerador-inscricao-estadual",
  category: "brasil",
  title: "Gerador de Inscrição Estadual",
  description:
    "Gerador de Inscrição Estadual no navegador, sem enviar dados a um servidor.",
  keywords: ["gerador", "brasil", "gerador"],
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
  island: () => import("../../components/tools/brasil/GeradorInscricaoEstadual"),
});

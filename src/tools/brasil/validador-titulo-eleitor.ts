import { defineTool } from "../define";

export const tool_validador_titulo_eleitor = defineTool({
  slug: "validador-titulo-eleitor",
  category: "brasil",
  title: "Validador de Título de Eleitor",
  description: "Valide título de eleitor pelo checksum local.",
  keywords: ["título de eleitor","validar","eleição","checksum"],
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
  island: () => import("../../components/tools/brasil/ValidadorTituloEleitor"),
});

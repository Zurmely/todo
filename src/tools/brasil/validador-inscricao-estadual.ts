import { defineTool } from "../define";

export const tool_validador_inscricao_estadual = defineTool({
  slug: "validador-inscricao-estadual",
  category: "brasil",
  title: "Validador de Inscrição Estadual",
  description: "Valide IE conforme regras da UF selecionada.",
  keywords: ["inscrição estadual","ie","validar","uf","fiscal"],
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
  island: () => import("../../components/tools/brasil/ValidadorInscricaoEstadual"),
});

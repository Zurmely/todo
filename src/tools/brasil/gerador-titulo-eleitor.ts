import { defineTool } from "../define";

export const tool_gerador_titulo_eleitor = defineTool({
  slug: "gerador-titulo-eleitor",
  category: "brasil",
  title: "Gerador de Título de Eleitor",
  description: "Gere título de eleitor com dígitos verificadores para testes eleitorais em software.",
  keywords: ["título de eleitor","eleição","documento","teste"],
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
  island: () => import("../../components/tools/brasil/GeradorTituloEleitor"),
});

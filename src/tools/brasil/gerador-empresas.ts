import { defineTool } from "../define";

export const tool_gerador_empresas = defineTool({
  slug: "gerador-empresas",
  category: "brasil",
  title: "Gerador de empresas",
  description: "Monte perfis de empresa (razão, CNPJ e IE) para cenários de teste integrados.",
  keywords: ["empresa","razão social","cnpj","massa de dados","teste"],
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
  island: () => import("../../components/tools/brasil/GeradorEmpresas"),
});

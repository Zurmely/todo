import { defineTool } from "../define";

export const tool_validador_cnpj = defineTool({
  slug: "validador-cnpj",
  category: "brasil",
  title: "Validador de CNPJ",
  description: "Valide CNPJ pelo cálculo local dos dígitos verificadores.",
  keywords: ["cnpj","validar","checksum","pj","cadastro"],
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
  island: () => import("../../components/tools/brasil/ValidadorCnpj"),
});

import { defineTool } from "../define";

export const tool_contrato_social = defineTool({
  slug: "contrato-social",
  category: "brasil",
  title: "Contrato social: placeholders",
  description: "Preencha modelo de contrato social com placeholders editáveis para rascunhos.",
  keywords: ["contrato social","empresa","modelo","jurídico","sociedade"],
  source: "brasil-extra",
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
  island: () => import("../../components/tools/brasil/ContratoSocial"),
});

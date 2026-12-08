import { defineTool } from "../define";

export const tool_simples_nacional = defineTool({
  slug: "simples-nacional",
  category: "brasil",
  title: "Simples Nacional (estimativa)",
  description:
    "Simples Nacional (estimativa) no navegador, sem enviar dados a um servidor.",
  keywords: ["simples", "brasil", "simples"],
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
  island: () => import("../../components/tools/brasil/SimplesNacional"),
});

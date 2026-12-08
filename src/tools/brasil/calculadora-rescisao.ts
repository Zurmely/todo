import { defineTool } from "../define";

export const tool_calculadora_rescisao = defineTool({
  slug: "calculadora-rescisao",
  category: "brasil",
  title: "Calculadora de rescisão de contrato",
  description:
    "Calculadora de rescisão de contrato no navegador, sem enviar dados a um servidor.",
  keywords: ["calculadora", "brasil", "calculadora"],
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
  island: () => import("../../components/tools/brasil/CalculadoraRescisao"),
});

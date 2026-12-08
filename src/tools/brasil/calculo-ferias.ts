import { defineTool } from "../define";

export const tool_calculo_ferias = defineTool({
  slug: "calculo-ferias",
  category: "brasil",
  title: "Cálculo de férias",
  description: "Estime valor de férias com abono e adicionais conforme entradas salariais.",
  keywords: ["férias","abono","clt","salário","rh"],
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
  island: () => import("../../components/tools/brasil/CalculoFerias"),
});

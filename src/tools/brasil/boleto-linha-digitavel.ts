import { defineTool } from "../define";

export const tool_boleto_linha_digitavel = defineTool({
  slug: "boleto-linha-digitavel",
  category: "brasil",
  title: "Boleto: linha digitável e código de barras",
  description: "Gere linha digitável e código de barras de boleto a partir dos campos bancários.",
  keywords: ["boleto","linha digitável","código de barras","ficha"],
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
  featured: true,
  island: () => import("../../components/tools/brasil/BoletoLinhaDigitavel"),
});

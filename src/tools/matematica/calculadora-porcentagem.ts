import { defineTool } from "../define";

export const tool_calculadora_porcentagem = defineTool({
  slug: "calculadora-porcentagem",
  category: "matematica",
  title: "Calculadora de porcentagem",
  description: "Calcule acréscimos, descontos e frações percentuais entre dois valores.",
  keywords: ["porcentagem","desconto","acréscimo","proporção"],
  source: "4devs",
  priority: "p1",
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
    "Categoria: Matemática"
  ],
  island: () => import("../../components/tools/matematica/CalculadoraPorcentagem"),
});

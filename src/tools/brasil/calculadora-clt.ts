import { defineTool } from "../define";

export const tool_calculadora_clt = defineTool({
  slug: "calculadora-clt",
  category: "brasil",
  title: "Calculadora CLT",
  description: "Simule encargos e bases CLT a partir do salário bruto informado.",
  keywords: ["clt","salário","encargos","trabalhista","rh"],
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
  island: () => import("../../components/tools/brasil/CalculadoraClt"),
});

import { defineTool } from "../define";

export const tool_calculadora_fgts = defineTool({
  slug: "calculadora-fgts",
  category: "brasil",
  title: "Calculadora FGTS",
  description: "Projete saldo e depósitos de FGTS com base no salário e tempo de serviço.",
  keywords: ["fgts","salário","depósito","trabalhista","rh"],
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
  island: () => import("../../components/tools/brasil/CalculadoraFgts"),
});

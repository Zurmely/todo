import { defineTool } from "../define";

export const PercentileCalculator = defineTool({
  slug: "percentile-calculator",
  category: "dados",
  title: "Calculadora de percentil",
  description: "Calcula percentis de uma lista numérica colada na ferramenta.",
  keywords: ["estatística","quartil","dados"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados"],
  island: () => import("@/components/tools/dados/PercentileCalculator"),
});

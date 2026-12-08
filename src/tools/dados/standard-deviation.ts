import { defineTool } from "../define";

export const StandardDeviation = defineTool({
  slug: "standard-deviation",
  category: "dados",
  title: "Standard Deviation Calculator",
  description: "Standard Deviation Calculator no navegador. Seus arquivos não são enviados a um servidor.",
  keywords: ["standard","deviation"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados"],
  island: () => import("@/components/tools/dados/StandardDeviation"),
});

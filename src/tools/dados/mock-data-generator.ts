import { defineTool } from "../define";

export const MockDataGenerator = defineTool({
  slug: "mock-data-generator",
  category: "dados",
  title: "Mock Data Generator",
  description: "Mock Data Generator no navegador. Seus arquivos não são enviados a um servidor.",
  keywords: ["mock","data","generator"],
  source: "jellykit",
  priority: "p1",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados"],
  island: () => import("@/components/tools/dados/MockDataGenerator"),
});

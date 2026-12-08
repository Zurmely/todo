import { defineTool } from "../define";

export const MockDataGenerator = defineTool({
  slug: "mock-data-generator",
  category: "dados",
  title: "Gerador de dados fictícios",
  description: "Produz registros aleatórios em JSON ou CSV para testes de interface.",
  keywords: ["mock","aleatório","protótipo","seed"],
  source: "jellykit",
  priority: "p1",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados"],
  island: () => import("@/components/tools/dados/MockDataGenerator"),
});

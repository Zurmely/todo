import { defineTool } from "../define";

export const JsonSchema = defineTool({
  slug: "json-schema",
  category: "dados",
  title: "JSON Schema Generator",
  description: "JSON Schema Generator no navegador. Seus arquivos não são enviados a um servidor.",
  keywords: ["json","schema"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados"],
  island: () => import("@/components/tools/dados/JsonSchema"),
});

import { defineTool } from "../define";

export const JsonToSql = defineTool({
  slug: "json-to-sql",
  category: "dados",
  title: "JSON para SQL INSERT",
  description: "Cria INSERTs SQL a partir de objetos ou arrays JSON.",
  keywords: ["sql","tabela","exportar"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados"],
  island: () => import("@/components/tools/dados/JsonToSql"),
});

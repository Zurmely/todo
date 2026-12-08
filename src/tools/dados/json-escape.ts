import { defineTool } from "../define";

export const JsonEscape = defineTool({
  slug: "json-escape",
  category: "dados",
  title: "JSON Escape",
  description: "JSON Escape no navegador. Seus arquivos não são enviados a um servidor.",
  keywords: ["json","escape"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados"],
  island: () => import("@/components/tools/dados/JsonEscape"),
});

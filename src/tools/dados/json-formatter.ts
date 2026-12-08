import { defineTool } from "../define";

export const JsonFormatter = defineTool({
  slug: "json-formatter",
  category: "dados",
  title: "Formatador JSON",
  description: "Indenta e organiza JSON para revisar configs e respostas de API.",
  keywords: ["indentar","organizar","api","config"],
  source: "jellykit",
  priority: "p1",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados"],
  island: () => import("@/components/tools/dados/JsonFormatter"),
});

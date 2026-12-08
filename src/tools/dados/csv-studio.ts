import { defineTool } from "../define";

export const CsvStudio = defineTool({
  slug: "csv-studio",
  category: "dados",
  title: "Estúdio CSV",
  description: "Edite, visualize e exporte planilhas CSV em um painel único.",
  keywords: ["editar","visualizar","exportar","tabela"],
  source: "jellykit",
  priority: "p0",
  featured: true,
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/dados/CsvStudio"),
});

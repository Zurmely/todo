import { defineTool } from "../define";

export const CsvDuplicates = defineTool({
  slug: "csv-duplicates",
  category: "dados",
  title: "Linhas duplicadas",
  description: "Encontra linhas repetidas para deduplicar bases antes da análise.",
  keywords: ["deduplicar","repetição","ferramenta"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/dados/CsvDuplicates"),
});

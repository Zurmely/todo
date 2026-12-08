import { defineTool } from "../define";

export const CsvToTsv = defineTool({
  slug: "csv-to-tsv",
  category: "dados",
  title: "CSV para TSV",
  description: "Converte separadores para tabulação usada em BI e planilhas.",
  keywords: ["tsv","tabulação","converter","exportar"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/dados/CsvToTsv"),
});

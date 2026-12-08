import { defineTool } from "../define";

export const CsvAnalyzer = defineTool({
  slug: "csv-analyzer",
  category: "dados",
  title: "Analisador de CSV",
  description: "Inspeciona colunas e amostras para validar a estrutura antes de importar.",
  keywords: ["planilha","colunas","amostra","importação"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/dados/CsvAnalyzer"),
});

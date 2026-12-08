import { defineTool } from "../define";

export const CsvMergeColumns = defineTool({
  slug: "csv-merge-columns",
  category: "dados",
  title: "Mesclar colunas",
  description: "Une campos em uma coluna com separador que você define.",
  keywords: ["concatenar","campo","ferramenta"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/dados/CsvMergeColumns"),
});

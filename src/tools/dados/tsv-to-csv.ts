import { defineTool } from "../define";

export const TsvToCsv = defineTool({
  slug: "tsv-to-csv",
  category: "dados",
  title: "TSV para CSV",
  description: "Converte tabulações em CSV com vírgula para Excel e editores.",
  keywords: ["tsv","vírgula","converter","planilha"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/dados/TsvToCsv"),
});

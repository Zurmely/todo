import { defineTool } from "../define";

export const CsvFormatter = defineTool({
  slug: "csv-formatter",
  category: "dados",
  title: "Formatador de CSV",
  description: "Alinha colunas e padroniza quebras para leitura em editores.",
  keywords: ["alinhar","colunas","legível","editor"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/dados/CsvFormatter"),
});

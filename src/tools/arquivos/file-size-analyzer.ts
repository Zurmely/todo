import { defineTool } from "../define";

export const FileSizeAnalyzer = defineTool({
  slug: "file-size-analyzer",
  category: "arquivos",
  title: "Analisador de tamanho",
  description: "Distribua o peso total por tipo e identifique os maiores arquivos.",
  keywords: ["peso","mb","análise"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Arquivos","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/arquivos/FileSizeAnalyzer"),
});

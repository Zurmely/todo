import { defineTool } from "../define";

export const ZipTool = defineTool({
  slug: "zip-tool",
  category: "arquivos",
  title: "Extrator ZIP",
  description: "Descompacte arquivos ZIP e baixe cada item separadamente.",
  keywords: ["extrair","zip","descompactar","download"],
  source: "jellykit",
  priority: "p1",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Arquivos","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/arquivos/ZipTool"),
});

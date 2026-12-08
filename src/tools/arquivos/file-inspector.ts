import { defineTool } from "../define";

export const FileInspector = defineTool({
  slug: "file-inspector",
  category: "arquivos",
  title: "Inspetor de arquivos",
  description: "Veja tipo MIME, tamanho, datas e amostra hexadecimal sem abrir outro programa.",
  keywords: ["metadados","mime","hex","tamanho"],
  source: "jellykit",
  priority: "p0",
  featured: true,
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Arquivos","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/arquivos/FileInspector"),
});

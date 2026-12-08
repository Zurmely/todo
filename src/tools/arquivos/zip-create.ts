import { defineTool } from "../define";

export const ZipCreate = defineTool({
  slug: "zip-create",
  category: "arquivos",
  title: "Criar ZIP",
  description: "Empacote vários arquivos em um único ZIP para enviar ou arquivar.",
  keywords: ["compactar","zip","pacote","download"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Arquivos","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/arquivos/ZipCreate"),
});

import { defineTool } from "../define";

export const DecryptFile = defineTool({
  slug: "decrypt-file",
  category: "arquivos",
  title: "Descriptografar arquivo",
  description: "Abra arquivos protegidos com a senha que você já possui.",
  keywords: ["senha","aes","ferramenta"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Arquivos","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/arquivos/DecryptFile"),
});

import { defineTool } from "../define";

export const EncryptFile = defineTool({
  slug: "encrypt-file",
  category: "arquivos",
  title: "Criptografar arquivo",
  description: "Proteja um arquivo com senha usando criptografia no navegador.",
  keywords: ["senha","proteger","ferramenta"],
  source: "jellykit",
  priority: "p2",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Arquivos","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/arquivos/EncryptFile"),
});

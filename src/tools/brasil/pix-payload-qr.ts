import { defineTool } from "../define";

export const tool_pix_payload_qr = defineTool({
  slug: "pix-payload-qr",
  category: "brasil",
  title: "PIX: payload e QR (BR Code)",
  description: "Monte payload PIX e QR no padrão BR Code a partir de chave, valor e descrição.",
  keywords: ["pix","br code","qr","copia e cola","cobrança"],
  source: "brasil-extra",
  priority: "p0",
  dependsOn: [
    "Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages",
    "Foundation: Design system",
    "Foundation: shadcn/ui no Astro + React islands",
    "Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)",
    "Foundation: i18n pt-BR",
    "Platform: App shell",
    "Platform: Tool registry",
    "Platform: Template de página de ferramenta",
    "Platform: Busca de ferramentas",
    "Categoria: Brasil"
  ],
  featured: true,
  island: () => import("../../components/tools/brasil/PixPayloadQr"),
});

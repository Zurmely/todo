import { defineTool } from "../define";

export const CssNoiseGenerator = defineTool({
  slug: "css-noise-generator",
  category: "design",
  title: "Ruído em CSS",
  description: "Crie texturas granuladas leves para fundos sem imagem pesada.",
  keywords: ["textura","fundo","granulado"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/CssNoiseGenerator"),
});

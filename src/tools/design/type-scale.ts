import { defineTool } from "../define";

export const TypeScale = defineTool({
  slug: "type-scale",
  category: "design",
  title: "Escala tipográfica",
  description: "Progride tamanhos de fonte com razão modular para hierarquia clara.",
  keywords: ["modular","hierarquia","tamanhos","rem"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/TypeScale"),
});

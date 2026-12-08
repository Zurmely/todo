import { defineTool } from "../define";

export const NeoBrutalismGenerator = defineTool({
  slug: "neo-brutalism-generator",
  category: "design",
  title: "Neo-brutalismo",
  description: "Cartões com bordas grossas, sombra sólida e cores contrastantes.",
  keywords: ["borda","contraste","cartão"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/NeoBrutalismGenerator"),
});

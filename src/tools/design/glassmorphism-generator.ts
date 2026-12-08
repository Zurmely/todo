import { defineTool } from "../define";

export const GlassmorphismGenerator = defineTool({
  slug: "glassmorphism-generator",
  category: "design",
  title: "Glassmorphism",
  description: "Fundo fosco com desfoque e borda semitransparente prontos para copiar.",
  keywords: ["vidro","blur","transparência","ui"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/GlassmorphismGenerator"),
});

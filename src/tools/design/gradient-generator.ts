import { defineTool } from "../define";

export const GradientGenerator = defineTool({
  slug: "gradient-generator",
  category: "design",
  title: "Gerador de gradientes",
  description: "Gerador de gradientes no navegador. Seus arquivos não são enviados a um servidor.",
  keywords: ["gradient","generator"],
  source: "jellykit",
  priority: "p0",
  featured: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/GradientGenerator"),
});

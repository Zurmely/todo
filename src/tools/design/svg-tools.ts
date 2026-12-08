import { defineTool } from "../define";

export const SvgTools = defineTool({
  slug: "svg-tools",
  category: "design",
  title: "Visualizador SVG",
  description: "Pré-visualize e inspecione SVG com zoom e fundo configurável.",
  keywords: ["visualizar","zoom","vetor","preview"],
  source: "jellykit",
  priority: "p1",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/SvgTools"),
});

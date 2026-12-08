import { defineTool } from "../define";

export const BorderRadius = defineTool({
  slug: "border-radius",
  category: "design",
  title: "Raio de borda CSS",
  description: "Monte cantos arredondados e copie o snippet pronto para o CSS.",
  keywords: ["border-radius","cantos","css","snippet"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/BorderRadius"),
});

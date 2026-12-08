import { defineTool } from "../define";

export const TextShadowGenerator = defineTool({
  slug: "text-shadow-generator",
  category: "design",
  title: "Sombra de texto",
  description: "Empilhe sombras coloridas em títulos e copie o CSS gerado.",
  keywords: ["text-shadow","título","legível","css"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/TextShadowGenerator"),
});

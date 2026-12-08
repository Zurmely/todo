import { defineTool } from "../define";

export const NeumorphismGenerator = defineTool({
  slug: "neumorphism-generator",
  category: "design",
  title: "Neumorfismo",
  description: "Sombras internas e externas suaves para controles em relevo.",
  keywords: ["relevo","soft","sombra","controle"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/NeumorphismGenerator"),
});

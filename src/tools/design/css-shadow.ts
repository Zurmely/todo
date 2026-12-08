import { defineTool } from "../define";

export const CssShadow = defineTool({
  slug: "css-shadow",
  category: "design",
  title: "Sombra em CSS",
  description: "Combine camadas de box-shadow e copie o valor final.",
  keywords: ["box-shadow","elevação","camadas","ui"],
  source: "jellykit",
  priority: "p2",
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/CssShadow"),
});

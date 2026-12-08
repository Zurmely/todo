import { defineTool } from "../define";

export const ColorTools = defineTool({
  slug: "color-tools",
  category: "design",
  title: "Seletor de cores",
  description: "Converta entre HEX, RGB e HSL e ajuste matiz, saturação e brilho.",
  keywords: ["hex","hsl","converter","matiz"],
  source: "jellykit",
  priority: "p0",
  featured: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Design"],
  island: () => import("@/components/tools/design/ColorTools"),
});

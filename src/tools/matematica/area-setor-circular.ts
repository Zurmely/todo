import { defineTool } from "../define";

export const tool_area_setor_circular = defineTool({
  slug: "area-setor-circular",
  category: "matematica",
  title: "Área do setor circular",
  description:
    "Área do setor circular calculado localmente no navegador.",
  keywords: ["matemática", "matematica", "area setor circular"],
  source: "4devs",
  priority: "p2",
  dependsOn: [
    "Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages",
    "Foundation: Design system",
    "Foundation: shadcn/ui no Astro + React islands",
    "Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)",
    "Foundation: i18n pt-BR",
    "Platform: App shell",
    "Platform: Tool registry",
    "Platform: Template de página de ferramenta",
    "Platform: Busca de ferramentas",
    "Categoria: Matemática"
  ],
  island: () => import("../../components/tools/matematica/AreaSetorCircular"),
});

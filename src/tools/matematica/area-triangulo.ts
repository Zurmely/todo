import { defineTool } from "../define";

export const tool_area_triangulo = defineTool({
  slug: "area-triangulo",
  category: "matematica",
  title: "Área do triângulo",
  description: "Calcule pela base e altura ou por três lados com a fórmula de Heron.",
  keywords: ["triângulo","área","heron","geometria"],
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
  island: () => import("../../components/tools/matematica/AreaTriangulo"),
});

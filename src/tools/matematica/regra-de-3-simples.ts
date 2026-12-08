import { defineTool } from "../define";

export const tool_regra_de_3_simples = defineTool({
  slug: "regra-de-3-simples",
  category: "matematica",
  title: "Regra de 3 simples",
  description: "Resolva proporção direta ou inversa com três valores conhecidos.",
  keywords: ["regra de três","proporção","razão","escala"],
  source: "4devs",
  priority: "p1",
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
  island: () => import("../../components/tools/matematica/RegraDe3Simples"),
});

import { defineTool } from "../define";

export const tool_cnpj_alfanumerico = defineTool({
  slug: "cnpj-alfanumerico",
  category: "brasil",
  title: "CNPJ alfanumérico (IN RFB 2.229/2024)",
  description: "Simule CNPJ alfanumérico conforme IN RFB 2.229/2024 para testes de sistemas futuros.",
  keywords: ["cnpj alfanumérico","in rfb","empresa","simulação","pj"],
  source: "brasil-extra",
  priority: "p0",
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
    "Categoria: Brasil"
  ],
  featured: true,
  island: () => import("../../components/tools/brasil/CnpjAlfanumerico"),
});

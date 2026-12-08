import { defineTool } from "../define";

export const tool_consulta_cep = defineTool({
  slug: "consulta-cep",
  category: "brasil",
  title: "Consulta CEP (mock + formatação)",
  description: "Formate CEP e consulte endereço de demonstração para protótipos de checkout.",
  keywords: ["cep","endereço","logradouro","formatação","correios"],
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
  island: () => import("../../components/tools/brasil/ConsultaCep"),
});

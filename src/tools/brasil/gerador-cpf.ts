import { defineTool } from "../define";

export const tool_gerador_cpf = defineTool({
  slug: "gerador-cpf",
  category: "brasil",
  title: "Gerador de CPF",
  description: "Gere CPF com máscara e dígitos verificadores válidos para testes de software e protótipos.",
  keywords: ["cpf","documento","checksum","máscara","teste","cadastro"],
  source: "4devs",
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
  island: () => import("../../components/tools/brasil/GeradorCpf"),
});

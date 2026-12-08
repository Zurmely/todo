import { defineTool } from "../define";

export const tool_gerador_pessoas = defineTool({
  slug: "gerador-pessoas",
  category: "brasil",
  title: "Gerador de pessoas",
  description: "Monte perfis de pessoa (nome, documentos e endereço) para massa de testes.",
  keywords: ["pessoa","cadastro","massa de dados","cpf","teste"],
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
  island: () => import("../../components/tools/brasil/GeradorPessoas"),
});

import { defineTool } from "../define";

export const tool_validador_cpf = defineTool({
  slug: "validador-cpf",
  category: "brasil",
  title: "Validador de CPF",
  description: "Confira dígitos verificadores de CPF antes de gravar em formulários ou bases de teste.",
  keywords: ["cpf","validar","checksum","dígito verificador","cadastro"],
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
  island: () => import("../../components/tools/brasil/ValidadorCpf"),
});

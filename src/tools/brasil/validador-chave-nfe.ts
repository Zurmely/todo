import { defineTool } from "../define";

export const tool_validador_chave_nfe = defineTool({
  slug: "validador-chave-nfe",
  category: "brasil",
  title: "Validador de chave de NF-e",
  description: "Valide chave de acesso de NF-e (44 dígitos) e extraia UF e série.",
  keywords: ["nf-e","chave de acesso","nota fiscal","validar","sefaz"],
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
  island: () => import("../../components/tools/brasil/ValidadorChaveNfe"),
});

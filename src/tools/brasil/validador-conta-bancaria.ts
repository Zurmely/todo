import { defineTool } from "../define";

export const tool_validador_conta_bancaria = defineTool({
  slug: "validador-conta-bancaria",
  category: "brasil",
  title: "Validador de conta bancária",
  description:
    "Validador de conta bancária no navegador, sem enviar dados a um servidor.",
  keywords: ["validador", "brasil", "validador"],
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
  island: () => import("../../components/tools/brasil/ValidadorContaBancaria"),
});

import { defineTool } from "../define";

export const tool_consulta_numero_banco = defineTool({
  slug: "consulta-numero-banco",
  category: "brasil",
  title: "Consulta número do banco",
  description: "Identifique o banco pelo código COMPE ou ISPB em tabela local.",
  keywords: ["banco","compe","ispb","código","febraban"],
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
  island: () => import("../../components/tools/brasil/ConsultaNumeroBanco"),
});

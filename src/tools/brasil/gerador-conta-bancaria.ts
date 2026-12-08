import { defineTool } from "../define";

export const tool_gerador_conta_bancaria = defineTool({
  slug: "gerador-conta-bancaria",
  category: "brasil",
  title: "Gerador de conta bancária",
  description: "Gere agência, conta e dígito bancário fictícios para testes de pagamento.",
  keywords: ["conta bancária","agência","banco","dígito","teste"],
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
  island: () => import("../../components/tools/brasil/GeradorContaBancaria"),
});

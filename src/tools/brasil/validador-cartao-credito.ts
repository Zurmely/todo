import { defineTool } from "../define";

export const tool_validador_cartao_credito = defineTool({
  slug: "validador-cartao-credito",
  category: "brasil",
  title: "Validador de cartão de crédito",
  description: "Verifique número de cartão pelo algoritmo de Luhn.",
  keywords: ["cartão","luhn","validar","pagamento","bandeira"],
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
  island: () => import("../../components/tools/brasil/ValidadorCartaoCredito"),
});

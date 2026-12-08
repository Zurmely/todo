import { defineTool } from "../define";

export const tool_conversor_numeros_romanos = defineTool({
  slug: "conversor-numeros-romanos",
  category: "matematica",
  title: "Conversor de números romanos",
  description:
    "Conversor de números romanos calculado localmente no navegador.",
  keywords: ["matemática", "matematica", "conversor numeros romanos"],
  source: "4devs",
  priority: "p1",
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
    "Categoria: Matemática"
  ],
  island: () => import("../../components/tools/matematica/ConversorNumerosRomanos"),
});

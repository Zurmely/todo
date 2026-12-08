import { defineTool } from "../define";

export const tool_gerador_pis_pasep = defineTool({
  slug: "gerador-pis-pasep",
  category: "brasil",
  title: "Gerador de PIS/PASEP",
  description: "Gere PIS/PASEP válidos por dígito verificador para massa de dados de RH.",
  keywords: ["pis","pasep","trabalhador","checksum","teste"],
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
  island: () => import("../../components/tools/brasil/GeradorPisPasep"),
});

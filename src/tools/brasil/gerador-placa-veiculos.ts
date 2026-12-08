import { defineTool } from "../define";

export const tool_gerador_placa_veiculos = defineTool({
  slug: "gerador-placa-veiculos",
  category: "brasil",
  title: "Gerador de placa de veículos",
  description: "Gere placas Mercosul e modelo antigo para testes de frota e estacionamento.",
  keywords: ["placa","mercosul","veículo","detran","teste"],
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
  island: () => import("../../components/tools/brasil/GeradorPlacaVeiculos"),
});

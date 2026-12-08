import { defineTool } from "../define";

export const JsonStudio = defineTool({
  slug: "json-studio",
  category: "dados",
  title: "Estúdio JSON",
  description: "Formate, valide e converta JSON em um espaço de trabalho único.",
  keywords: ["editar","validar","converter","painel"],
  source: "jellykit",
  priority: "p1",
  fileInput: true,
  dependsOn: ["Foundation: Astro + TypeScript + Tailwind no Cloudflare Pages","Foundation: Design system","Foundation: shadcn/ui no Astro + React islands","Foundation: Primitivos shadcn (Button, Input, Textarea, Select, Dialog, Tabs, Card, Dropzone)","Foundation: i18n pt-BR","Platform: App shell","Platform: Tool registry","Platform: Template de página de ferramenta","Platform: Busca de ferramentas","Categoria: Dados","Platform: Helpers de arquivo no cliente"],
  island: () => import("@/components/tools/dados/JsonStudio"),
});

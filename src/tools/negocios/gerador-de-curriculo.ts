import { defineTool } from "../define";

export const geradorDeCurriculoTool = defineTool({
  slug: "gerador-de-curriculo",
  category: "negocios",
  title: "Gerador de currículo",
  title: null,
  description: "Preencha seções profissionais e gere currículo em layout pronto para PDF.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "4devs",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Gerador de currículo"],
  island: () => import("@/components/tools/ToolHost"),
});

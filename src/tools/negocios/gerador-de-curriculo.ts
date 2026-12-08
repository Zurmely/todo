import { defineTool } from "../define";

export const geradorDeCurriculoTool = defineTool({
  slug: "gerador-de-curriculo",
  category: "negocios",
  title: "Gerador de currículo",
  description: "Gerador de currículo: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["gerador-de-curriculo","negocios","ferramenta","pt-BR"],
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

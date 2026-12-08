import { defineTool } from "../define";

export const simpleBillGeneratorTool = defineTool({
  slug: "simple-bill-generator",
  category: "negocios",
  title: "Simple Bill Generator",
  description: "Simple Bill Generator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["simple-bill-generator","negocios","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Simple Bill Generator"],
  island: () => import("@/components/tools/ToolHost"),
});

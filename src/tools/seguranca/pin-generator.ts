import { defineTool } from "../define";

export const pinGeneratorTool = defineTool({
  slug: "pin-generator",
  category: "seguranca",
  title: "PIN Generator",
  description: "PIN Generator: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["pin-generator","seguranca","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["PIN Generator"],
  island: () => import("@/components/tools/ToolHost"),
});

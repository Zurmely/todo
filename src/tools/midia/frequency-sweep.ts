import { defineTool } from "../define";

export const frequencySweepTool = defineTool({
  slug: "frequency-sweep",
  category: "midia",
  title: "Frequency Sweep",
  description: "Frequency Sweep: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["frequency-sweep","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Frequency Sweep"],
  island: () => import("@/components/tools/ToolHost"),
});

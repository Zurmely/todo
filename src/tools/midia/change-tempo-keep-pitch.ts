import { defineTool } from "../define";

export const changeTempoKeepPitchTool = defineTool({
  slug: "change-tempo-keep-pitch",
  category: "midia",
  title: "Change Tempo (Keep Pitch)",
  description: "Change Tempo (Keep Pitch): processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["change-tempo-keep-pitch","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Change Tempo (Keep Pitch)"],
  island: () => import("@/components/tools/ToolHost"),
});

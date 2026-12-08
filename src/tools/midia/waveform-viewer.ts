import { defineTool } from "../define";

export const waveformViewerTool = defineTool({
  slug: "waveform-viewer",
  category: "midia",
  title: "Waveform Viewer",
  description: "Waveform Viewer: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["waveform-viewer","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Waveform Viewer"],
  island: () => import("@/components/tools/ToolHost"),
});

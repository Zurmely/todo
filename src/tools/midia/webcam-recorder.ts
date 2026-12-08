import { defineTool } from "../define";

export const webcamRecorderTool = defineTool({
  slug: "webcam-recorder",
  category: "midia",
  title: "Webcam Recorder",
  description: "Webcam Recorder: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["webcam-recorder","midia","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Webcam Recorder"],
  island: () => import("@/components/tools/ToolHost"),
});

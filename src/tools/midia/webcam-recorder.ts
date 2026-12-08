import { defineTool } from "../define";

export const webcamRecorderTool = defineTool({
  slug: "webcam-recorder",
  category: "midia",
  title: "Gravador de webcam",,
  description: "Capture vídeo pela webcam e salve o arquivo gravado.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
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

import { defineTool } from "../define";

export const resizeVideoTool = defineTool({
  slug: "resize-video",
  category: "midia",
  title: "Redimensionar vídeo",,
  description: "Altere largura e altura do vídeo para outra resolução.",,
  keywords: ["áudio","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Resize Video"],
  island: () => import("@/components/tools/ToolHost"),
});

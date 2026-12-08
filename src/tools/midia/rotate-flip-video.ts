import { defineTool } from "../define";

export const rotateFlipVideoTool = defineTool({
  slug: "rotate-flip-video",
  category: "midia",
  title: "Girar ou espelhar vídeo",,
  description: "Gire ou espelhe o vídeo para corrigir orientação.",,
  keywords: ["áudio","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Rotate / Flip Video"],
  island: () => import("@/components/tools/ToolHost"),
});

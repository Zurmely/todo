import { defineTool } from "../define";

export const cropVideoTool = defineTool({
  slug: "crop-video",
  category: "midia",
  title: "Recortar vídeo",,
  description: "Recorte a área visível do vídeo e exporte no formato desejado.",,
  keywords: ["áudio","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Crop Video"],
  island: () => import("@/components/tools/ToolHost"),
});

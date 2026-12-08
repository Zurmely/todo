import { defineTool } from "../define";

export const trimVideoTool = defineTool({
  slug: "trim-video",
  category: "midia",
  title: "Cortar vídeo",,
  description: "Corte início e fim de um vídeo e exporte apenas o intervalo escolhido.",,
  keywords: ["áudio","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p1",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Trim Video"],
  island: () => import("@/components/tools/ToolHost"),
});

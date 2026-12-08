import { defineTool } from "../define";

export const changeTempoKeepPitchTool = defineTool({
  slug: "change-tempo-keep-pitch",
  category: "midia",
  title: "Tempo do áudio (manter tom)",,
  description: "Ajuste o andamento do áudio preservando o tom original.",,
  keywords: ["vídeo","converter","editar","exportar","pt-BR"],,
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

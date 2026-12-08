import { defineTool } from "../define";

export const stereoMonoTool = defineTool({
  slug: "stereo-mono",
  category: "midia",
  title: "Estéreo e mono",,
  description: "Converta áudio estéreo em mono ou duplique mono em dois canais.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Stereo ↔ Mono"],
  island: () => import("@/components/tools/ToolHost"),
});

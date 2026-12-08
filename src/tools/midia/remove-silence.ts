import { defineTool } from "../define";

export const removeSilenceTool = defineTool({
  slug: "remove-silence",
  category: "midia",
  title: "Remover silêncio",,
  description: "Detecte e corte trechos silenciosos no início, meio ou fim do áudio.",,
  keywords: ["áudio","vídeo","converter","editar","exportar","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Remove Silence"],
  island: () => import("@/components/tools/ToolHost"),
});

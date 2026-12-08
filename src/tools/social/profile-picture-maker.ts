import { defineTool } from "../define";

export const profilePictureMakerTool = defineTool({
  slug: "profile-picture-maker",
  category: "social",
  title: "Profile Picture Maker",
  description: "Profile Picture Maker: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["profile-picture-maker","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["Profile Picture Maker"],
  island: () => import("@/components/tools/ToolHost"),
});

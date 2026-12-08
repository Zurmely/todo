import { defineTool } from "../define";

export const profilePictureMakerTool = defineTool({
  slug: "profile-picture-maker",
  category: "social",
  title: "Foto de perfil",,
  description: "Recorte e enquadre foto de perfil com moldura circular ou quadrada.",,
  keywords: ["redes","post","legenda","imagem","pt-BR"],,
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

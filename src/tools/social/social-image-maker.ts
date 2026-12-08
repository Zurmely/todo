import { defineTool } from "../define";

export const socialImageMakerTool = defineTool({
  slug: "social-image-maker",
  category: "social",
  title: "Criador de imagem para redes sociais",
  description: "Criador de imagem para redes sociais: processamento 100% no navegador, sem enviar dados a servidores.",
  keywords: ["social-image-maker","social","ferramenta","pt-BR"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: true,
  aliases: ["Social Image Maker"],
  island: () => import("@/components/tools/ToolHost"),
});

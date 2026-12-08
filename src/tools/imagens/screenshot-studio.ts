import { defineImagensTool } from "./define";

export const screenshotStudio = defineImagensTool({
  slug: "screenshot-studio",
  title: "Estúdio de capturas",
  description: "Capture, recorte e anote telas com exportação rápida.",
  priority: "p0",
  featured: true,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["estúdio de capturas"],
  kind: "screenshot-studio",
  island: () => import("../../components/tools/imagens/ScreenshotStudio.tsx"),
});

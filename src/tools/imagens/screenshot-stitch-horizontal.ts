import { defineImagensTool } from "./define";

export const screenshotStitchHorizontal = defineImagensTool({
  slug: "screenshot-stitch-horizontal",
  title: "Screenshot Stitch Horizontal",
  description: "Une capturas de tela lado a lado em panorama horizontal.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["screenshot stitch horizontal"],
  kind: "combine",
  island: () => import("../../components/tools/imagens/ScreenshotStitchHorizontal.tsx"),
});

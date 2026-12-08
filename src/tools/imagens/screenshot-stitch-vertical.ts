import { defineImagensTool } from "./define";

export const screenshotStitchVertical = defineImagensTool({
  slug: "screenshot-stitch-vertical",
  title: "Screenshot Stitch Vertical",
  description: "Empilha capturas longas em uma única imagem vertical.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["screenshot stitch vertical"],
  kind: "combine",
  island: () => import("../../components/tools/imagens/ScreenshotStitchVertical.tsx"),
});

import { defineImagensTool } from "./define";

export const screenshotStitchVertical = defineImagensTool({
  slug: "screenshot-stitch-vertical",
  title: "Screenshot Stitch Vertical",
  description: "Screenshot Stitch Vertical no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["screenshot", "stitch", "vertical"],
  aliases: ["screenshot stitch vertical"],
  kind: "combine",
  island: () => import("../../components/tools/imagens/ScreenshotStitchVertical.tsx"),
});

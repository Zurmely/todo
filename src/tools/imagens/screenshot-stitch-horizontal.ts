import { defineImagensTool } from "./define";

export const screenshotStitchHorizontal = defineImagensTool({
  slug: "screenshot-stitch-horizontal",
  title: "Screenshot Stitch Horizontal",
  description: "Screenshot Stitch Horizontal no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["screenshot", "stitch", "horizontal"],
  aliases: ["screenshot stitch horizontal"],
  kind: "combine",
  island: () => import("../../components/tools/imagens/ScreenshotStitchHorizontal.tsx"),
});

import { defineImagensTool } from "./define";

export const screenshotStudio = defineImagensTool({
  slug: "screenshot-studio",
  title: "Estúdio de capturas",
  description: "Estúdio de capturas no navegador. Nada é enviado a um servidor.",
  priority: "p0",
  featured: true,
  fileInput: true,
  keywords: ["screenshot", "studio"],
  aliases: ["estúdio de capturas"],
  kind: "screenshot-studio",
  island: () => import("../../components/tools/imagens/ScreenshotStudio.tsx"),
});

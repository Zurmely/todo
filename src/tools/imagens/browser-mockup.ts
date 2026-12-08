import { defineImagensTool } from "./define";

export const browserMockup = defineImagensTool({
  slug: "browser-mockup",
  title: "Browser Mockup",
  description: "Encaixe capturas em moldura de navegador para apresentações.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["browser mockup"],
  kind: "mockup-browser",
  island: () => import("../../components/tools/imagens/BrowserMockup.tsx"),
});

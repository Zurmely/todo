import { defineImagensTool } from "./define";

export const browserMockup = defineImagensTool({
  slug: "browser-mockup",
  title: "Browser Mockup",
  description: "Browser Mockup no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["browser", "mockup"],
  aliases: ["browser mockup"],
  kind: "mockup-browser",
  island: () => import("../../components/tools/imagens/BrowserMockup.tsx"),
});

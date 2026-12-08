import { defineImagensTool } from "./define";

export const laptopMockup = defineImagensTool({
  slug: "laptop-mockup",
  title: "Laptop Mockup",
  description: "Laptop Mockup no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["laptop", "mockup"],
  aliases: ["laptop mockup"],
  kind: "mockup-laptop",
  island: () => import("../../components/tools/imagens/LaptopMockup.tsx"),
});

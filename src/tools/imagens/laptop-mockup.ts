import { defineImagensTool } from "./define";

export const laptopMockup = defineImagensTool({
  slug: "laptop-mockup",
  title: "Laptop Mockup",
  description: "Apresente interfaces em moldura de notebook.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar","foto"],
  aliases: ["laptop mockup"],
  kind: "mockup-laptop",
  island: () => import("../../components/tools/imagens/LaptopMockup.tsx"),
});

import { defineImagensTool } from "./define";

export const blurImage = defineImagensTool({
  slug: "blur-image",
  title: "Blur Image",
  description: "Blur Image no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["blur", "image"],
  aliases: ["blur image"],
  kind: "effect",
  effect: "blur",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});

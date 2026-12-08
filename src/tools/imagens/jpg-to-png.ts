import { defineImagensTool } from "./define";

export const jpgToPng = defineImagensTool({
  slug: "jpg-to-png",
  title: "JPG para PNG",
  description: "JPG para PNG no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["jpg", "to", "png"],
  aliases: ["jpg para png"],
  kind: "format-pair",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});

import { defineImagensTool } from "./define";

export const imageToIco = defineImagensTool({
  slug: "image-to-ico",
  title: "Image To Ico",
  description: "Image To Ico no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["image", "to", "ico"],
  aliases: ["image to ico"],
  kind: "ico",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});

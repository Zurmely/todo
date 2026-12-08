import { defineImagensTool } from "./define";

export const webcamPhoto = defineImagensTool({
  slug: "webcam-photo",
  title: "Foto pela webcam",
  description: "Foto pela webcam no navegador. Nada é enviado a um servidor.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["webcam", "photo"],
  aliases: ["foto pela webcam"],
  kind: "webcam",
  island: () => import("../../components/tools/RegistryPlaceholder.tsx"),
});

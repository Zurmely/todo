import { defineImagensTool } from "./define";

export const webcamPhoto = defineImagensTool({
  slug: "webcam-photo",
  title: "Foto pela webcam",
  description: "Capture foto pela câmera do dispositivo e exporte.",
  priority: "p2",
  featured: false,
  fileInput: true,
  keywords: ["imagem","editar","exportar"],
  aliases: ["foto pela webcam"],
  kind: "webcam",
  island: () => import("../../components/tools/imagens/WebcamPhoto.tsx"),
});

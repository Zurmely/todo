import { defineImagensTool } from "./define";

export const imageWatermark = defineImagensTool({
  slug: "image-watermark",
  title: "Image Watermark",
  description: "Sobreponha texto ou logotipo com opacidade e posição.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["legenda","logotipo","opacidade","texto"],
  aliases: ["image watermark"],
  kind: "watermark",
  island: () => import("../../components/tools/imagens/ImageWatermark.tsx"),
});

import { defineImagensTool } from "./define";

export const imageWatermark = defineImagensTool({
  slug: "image-watermark",
  title: "Image Watermark",
  description: "Image Watermark no navegador. Nada é enviado a um servidor.",
  priority: "p1",
  featured: true,
  fileInput: true,
  keywords: ["image", "watermark"],
  aliases: ["image watermark"],
  kind: "watermark",
  island: () => import("../../components/tools/imagens/ImageWatermark.tsx"),
});

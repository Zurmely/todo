import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const QrGenerator: ToolDefinition = defineTool({
  slug: "qr-generator",
  category: "utilidades",
  title: "Gerador de QR Code",
  description: "Crie QR Codes para links, texto, Wi-Fi e contatos (vCard) em PNG ou SVG, 100% no navegador.",
  keywords: ["qr","qr code","wifi","vcard","png","svg"],
  source: "jellykit",
  priority: "p0",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: true,
  island: () => import("@/components/tools/utilidades/QrGenerator.tsx"),
});

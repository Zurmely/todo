import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const WifiQrCode: ToolDefinition = defineTool({
  slug: "wifi-qr-code",
  category: "utilidades",
  title: "QR Code Wi-Fi",
  description: "Monte string WIFI: para QR (use o gerador QR). Processamento 100% no navegador.",
  keywords: ["wifi","qr"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/WifiQrCode.tsx"),
});

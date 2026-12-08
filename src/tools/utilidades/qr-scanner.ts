import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const QrScanner: ToolDefinition = defineTool({
  slug: "qr-scanner",
  category: "utilidades",
  title: "Leitor de QR Code",
  description: "Leia QR pela câmera; processamento local. Processamento 100% no navegador.",
  keywords: ["qr","scanner"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/QrScanner.tsx"),
});

import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const ContactQrCodeVcard: ToolDefinition = defineTool({
  slug: "contact-qr-code-vcard",
  category: "utilidades",
  title: "Contact QR Code (vCard)",
  description: "Gere QR Code de contato (vCard) no aba Contato do gerador de QR.",
  keywords: ["vcard","qr","contato"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/ContactQrCodeVcard.tsx"),
});

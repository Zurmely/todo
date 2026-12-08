import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_change_password = defineTool({
  slug: "pdf-change-password",
  category: "pdf",
  title: "Alterar senha do PDF",
  description: "Troca a senha de abertura do documento. Nada sai do seu dispositivo.",
  keywords: ["pdf", "change password"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfChangePasswordIsland")),
});

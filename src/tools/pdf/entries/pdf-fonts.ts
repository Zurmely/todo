import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_fonts = defineTool({
  slug: "pdf-fonts",
  category: "pdf",
  title: "Inspetor de fontes",
  description: "Lista fontes embutidas e padrão usadas no arquivo. Nada sai do seu dispositivo.",
  keywords: ["pdf", "fonts"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfFontsIsland")),
});

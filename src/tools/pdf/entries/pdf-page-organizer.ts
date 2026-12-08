import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const pdf_page_organizer = defineTool({
  slug: "pdf-page-organizer",
  category: "pdf",
  title: "Organizador de páginas",
  description: "Reordene miniaturas por arrastar e baixe o PDF reorganizado.",
  keywords: ["reordenar","miniaturas","organizar","arrastar"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: true,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PdfPageOrganizerIsland")),
});

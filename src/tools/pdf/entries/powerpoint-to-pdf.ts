import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const powerpoint_to_pdf = defineTool({
  slug: "powerpoint-to-pdf",
  category: "pdf",
  title: "PowerPoint para PDF",
  description: "Monta PDF a partir de slides exportados como imagens.",
  keywords: ["slides","apresentação","pptx","exportar"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: false,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("PowerpointToPdfIsland")),
});

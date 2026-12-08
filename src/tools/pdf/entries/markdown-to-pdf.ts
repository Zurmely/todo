import { defineTool } from "../../define";
import { PDF_DEPENDS_ON } from "@/lib/pdf/constants";

export const markdown_to_pdf = defineTool({
  slug: "markdown-to-pdf",
  category: "pdf",
  title: "Markdown para PDF",
  description: "Gera PDF a partir de Markdown (texto simples). Nada sai do seu dispositivo.",
  keywords: ["pdf", "markdown to pdf"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...PDF_DEPENDS_ON],
  fileInput: false,
  featured: false,
  island: () => import("@/components/tools/pdf/loaders").then((m) => m.loadPdfIsland("MarkdownToPdfIsland")),
});

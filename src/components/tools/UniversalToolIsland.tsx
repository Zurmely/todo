import { PdfIsland } from "./pdf/PdfIsland";
import type { ToolDefinition } from "@/tools/types";

type Props = {
  tool: Pick<ToolDefinition, "category" | "slug">;
};

export default function UniversalToolIsland({ tool }: Props) {
  if (tool.category === "pdf") {
    return <PdfIsland slug={tool.slug} />;
  }
  return <p className="text-muted-foreground text-sm">Ferramenta em construção.</p>;
}
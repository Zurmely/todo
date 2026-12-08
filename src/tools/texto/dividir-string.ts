import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const DividirString: ToolDefinition = defineTool({
  slug: "dividir-string",
  category: "texto",
  title: "Dividir string",
  description: "Separe valores por vírgula em linhas.",
  keywords: ["dividir","split","vírgula"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/DividirString.tsx"),
});

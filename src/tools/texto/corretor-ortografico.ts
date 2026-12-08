import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const CorretorOrtografico: ToolDefinition = defineTool({
  slug: "corretor-ortografico",
  category: "texto",
  title: "Corretor ortográfico",
  description: "Edite texto com verificação ortográfica do navegador (sem enviar ao servidor).",
  keywords: ["ortografia","corretor","texto"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/CorretorOrtografico.tsx"),
});

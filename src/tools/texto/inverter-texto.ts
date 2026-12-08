import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const InverterTexto: ToolDefinition = defineTool({
  slug: "inverter-texto",
  category: "texto",
  title: "Inverter texto",
  description: "Inverta a ordem dos caracteres do texto.",
  keywords: ["inverter","reverso","texto"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/InverterTexto.tsx"),
});

import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const MaiusculasMinusculas: ToolDefinition = defineTool({
  slug: "maiusculas-minusculas",
  category: "texto",
  title: "Maiúsculas e minúsculas",
  description: "Transforme todo o texto em maiúsculas rapidamente.",
  keywords: ["maiúscula","minúscula","texto"],
  source: "4devs",
  priority: "p1",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/MaiusculasMinusculas.tsx"),
});

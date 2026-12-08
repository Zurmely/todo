import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const LetrasPersonalizadas: ToolDefinition = defineTool({
  slug: "letras-personalizadas",
  category: "texto",
  title: "Letras personalizadas",
  description: "Estilos Unicode para redes sociais. Processamento 100% no navegador.",
  keywords: ["letras","unicode"],
  source: "4devs",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Texto"],
  featured: false,
  island: () => import("@/components/tools/texto/LetrasPersonalizadas.tsx"),
});

import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const QuadraticSolver: ToolDefinition = defineTool({
  slug: "quadratic-solver",
  category: "utilidades",
  title: "Equação do 2º grau",
  description: "Raízes de ax² + bx + c = 0. Processamento 100% no navegador.",
  keywords: ["quadrática","bhaskara"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/QuadraticSolver.tsx"),
});

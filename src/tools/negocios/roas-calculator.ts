import { defineTool } from "../define";

export const roasCalculatorTool = defineTool({
  slug: "roas-calculator",
  category: "negocios",
  title: "Calculadora de ROAS",,
  description: "Calcule retorno sobre gasto em anúncios (ROAS) com receita atribuída.",,
  keywords: ["empresa","vendas","documento","financeiro","pt-BR"],,
  source: "jellykit",
  priority: "p2",
  dependsOn: [
  "Platform: App shell",
  "Platform: Tool registry",
  "Platform: Template de página de ferramenta"
],
  featured: false,
  aliases: ["ROAS Calculator"],
  island: () => import("@/components/tools/ToolHost"),
});

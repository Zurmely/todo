import { defineTool } from "../define";
import { STANDARD_DEPENDS_ON } from "../shared";
import type { ToolDefinition } from "../types";

export const TemperatureConverter: ToolDefinition = defineTool({
  slug: "temperature-converter",
  category: "utilidades",
  title: "Conversor de temperatura",
  description: "Celsius, Fahrenheit e Kelvin. Processamento 100% no navegador.",
  keywords: ["temperatura","celsius"],
  source: "jellykit",
  priority: "p2",
  dependsOn: [...STANDARD_DEPENDS_ON, "Categoria: Utilidades"],
  featured: false,
  island: () => import("@/components/tools/utilidades/TemperatureConverter.tsx"),
});

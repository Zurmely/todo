import type { CategoryId } from "@/tools/types";

import type { ToolCardMarkId } from "./types";

const bySlug: Record<string, ToolCardMarkId> = {
  "area-circulo": "circle",
  "area-quadrado": "square",
  "area-retangulo": "rectangle",
  "area-triangulo": "triangle",
  "area-trapezio": "trapezoid",
  "area-paralelogramo": "parallelogram",
  "area-losango": "rhombus",
  "area-elipse": "ellipse",
  "area-hexagono": "hexagon",
  "area-pentagono": "pentagon",
  "area-poligono-regular": "polygon",
  "area-coroa-circular": "annulus",
  "area-setor-circular": "sector",
  "calculadora-porcentagem": "percent",
  "conversor-numeros-romanos": "roman",
  "fatorar-numero": "factors",
  mdc: "gcd",
  mmc: "lcm",
  "regra-de-3-simples": "proportion",
  "resto-divisao": "remainder",
};

export function resolveToolCardMark(
  tool: Pick<{ slug: string; category: CategoryId }, "slug" | "category">,
): ToolCardMarkId {
  void tool.category;
  return bySlug[tool.slug] ?? "generic";
}
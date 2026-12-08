import type { CategoryId } from "@/tools/types";

/** Stable ids for inline SVG / Lucide silhouettes on tool cards. */
export type ToolCardMarkId =
  | "circle"
  | "square"
  | "rectangle"
  | "triangle"
  | "trapezoid"
  | "parallelogram"
  | "rhombus"
  | "ellipse"
  | "hexagon"
  | "pentagon"
  | "polygon"
  | "annulus"
  | "sector"
  | "percent"
  | "roman"
  | "factors"
  | "gcd"
  | "lcm"
  | "proportion"
  | "remainder"
  | "generic";

export type ToolCardViewModel = {
  href: string;
  title: string;
  description: string;
  categoryId: CategoryId;
  markId: ToolCardMarkId;
};
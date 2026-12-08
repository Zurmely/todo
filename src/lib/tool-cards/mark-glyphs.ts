/** 24×24 viewBox paths (stroke-based silhouettes for Matemática Áreas). */
export const geometricMarkGlyphs = {
  circle: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z",
  square: "M5 5h14v14H5z",
  rectangle: "M4 8h16v8H4z",
  triangle: "M12 5 20 19H4z",
  trapezoid: "M7 7h10l3 10H4z",
  parallelogram: "M8 6h11l-3 12H5z",
  rhombus: "M12 4 20 12 12 20 4 12z",
  ellipse: "M12 22c4.5 0 9-3.582 9-8s-4.5-8-9-8-9 3.582-9 8 4.5 8 9 8Z",
  hexagon: "M12 3 20 7.5V16.5L12 21 4 16.5V7.5z",
  pentagon: "M12 3 19.5 10.5 16 19.5H8L4.5 10.5z",
  polygon: "M12 3 20 8v8l-8 5-8-5V8z",
  annulus: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Zm0-6a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  sector: "M12 3 20 17H4z M12 12 12 3",
  percent: "M19 5 5 19M7.5 6.5a2 2 0 1 0 0-3 2 2 0 0 0 0 3Zm9 15a2 2 0 1 0 0-3 2 2 0 0 0 0 3Z",
  roman: "M7 4h2v16H7zm4 0h2v16h-2zm4 0h2v16h-2z",
  factors: "M6 6h4v4H6zm8 8h4v4h-4zM6 14h4v4H6z",
  gcd: "M8 8h8v2H8zm0 6h8v2H8z",
  lcm: "M6 6v12M18 6v12M6 12h12",
  proportion: "M6 6h4v8H6zm8 4h4v8h-4z",
  remainder: "M8 7h8M8 12h5M8 17h8",
  generic: "M12 3v18M3 12h18",
} as const;

export type GeometricMarkId = keyof typeof geometricMarkGlyphs;

/** @deprecated Use markPaths() — kept for tests that import markGlyphs */
export const markGlyphs: Record<GeometricMarkId, string> = geometricMarkGlyphs;
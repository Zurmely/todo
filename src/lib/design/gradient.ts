export type GradientType = "linear" | "radial" | "conic";

export type GradientStop = { color: string; position: number };

export type GradientOptions = {
  type: GradientType;
  angle: number;
  stops: GradientStop[];
};

export function buildGradientCss({ type, angle, stops }: GradientOptions): string {
  const ordered = [...stops].sort((a, b) => a.position - b.position);
  const list = ordered.map((s) => `${s.color} ${s.position}%`).join(", ");
  switch (type) {
    case "linear":
      return `linear-gradient(${angle}deg, ${list})`;
    case "radial":
      return `radial-gradient(circle at center, ${list})`;
    case "conic":
      return `conic-gradient(from ${angle}deg, ${list})`;
  }
}
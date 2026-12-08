/** Simulate common color-vision deficiencies on RGBA data. */

export type ColorBlindMode = "protanopia" | "deuteranopia" | "tritanopia";

const MATRICES: Record<ColorBlindMode, number[]> = {
  protanopia: [0.56667, 0.43333, 0, 0.55833, 0.44167, 0, 0, 0.24167, 0.75833],
  deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
  tritanopia: [0.95, 0.05, 0, 0, 0.43333, 0.56667, 0, 0.475, 0.525],
};

export function simulateColorBlindness(
  data: ImageData,
  mode: ColorBlindMode,
): void {
  const m = MATRICES[mode];
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i]!;
    const g = d[i + 1]!;
    const b = d[i + 2]!;
    d[i] = Math.min(255, r * m[0]! + g * m[1]! + b * m[2]!);
    d[i + 1] = Math.min(255, r * m[3]! + g * m[4]! + b * m[5]!);
    d[i + 2] = Math.min(255, r * m[6]! + g * m[7]! + b * m[8]!);
  }
}
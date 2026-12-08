import { geometricMarkGlyphs } from "./mark-glyphs";
import { lucideMarkGlyphs } from "./lucide-glyphs.generated";
import type { ToolCardMarkId } from "./types";

/** Stroke path `d` values for one mark tile (one or more Lucide paths). */
export function markPaths(markId: ToolCardMarkId): readonly string[] {
  if (markId in geometricMarkGlyphs) {
    const glyph = geometricMarkGlyphs[markId as keyof typeof geometricMarkGlyphs];
    return Array.isArray(glyph) ? glyph : [glyph];
  }
  if (markId in lucideMarkGlyphs) {
    return lucideMarkGlyphs[markId as keyof typeof lucideMarkGlyphs];
  }
  return [geometricMarkGlyphs.generic];
}
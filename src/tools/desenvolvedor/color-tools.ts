import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const ColorTools = defineTool({
  slug: "color-tools",
  category: "desenvolvedor",
  title: titleForSlug("color-tools", "Color Picker"),
  description: descriptionForSlug("color-tools", "Color Picker"),
  keywords: keywordsForSlug("color-tools", "Color Picker"),
  source: "jellykit",
  priority: "p0",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: true,
  island: () => import("@/components/tools/desenvolvedor/islands/ColorTools"),
});

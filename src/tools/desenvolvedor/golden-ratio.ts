import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const GoldenRatio = defineTool({
  slug: "golden-ratio",
  category: "desenvolvedor",
  title: titleForSlug("golden-ratio", "Golden Ratio Calculator"),
  description: descriptionForSlug("golden-ratio", "Golden Ratio Calculator"),
  keywords: keywordsForSlug("golden-ratio", "Golden Ratio Calculator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/GoldenRatio"),
});

import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UnicodeInspector = defineTool({
  slug: "unicode-inspector",
  category: "desenvolvedor",
  title: titleForSlug("unicode-inspector", "Unicode Character Inspector"),
  description: descriptionForSlug("unicode-inspector", "Unicode Character Inspector"),
  keywords: keywordsForSlug("unicode-inspector", "Unicode Character Inspector"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UnicodeInspector"),
});

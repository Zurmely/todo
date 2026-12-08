import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CssFormatter = defineTool({
  slug: "css-formatter",
  category: "desenvolvedor",
  title: titleForSlug("css-formatter", "CSS Formatter"),
  description: descriptionForSlug("css-formatter", "CSS Formatter"),
  keywords: keywordsForSlug("css-formatter", "CSS Formatter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CssFormatter"),
});

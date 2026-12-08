import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CssMinifier = defineTool({
  slug: "css-minifier",
  category: "desenvolvedor",
  title: titleForSlug("css-minifier", "CSS Minifier"),
  description: descriptionForSlug("css-minifier", "CSS Minifier"),
  keywords: keywordsForSlug("css-minifier", "CSS Minifier"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CssMinifier"),
});

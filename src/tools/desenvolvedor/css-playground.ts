import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CssPlayground = defineTool({
  slug: "css-playground",
  category: "desenvolvedor",
  title: titleForSlug("css-playground", "CSS Playground"),
  description: descriptionForSlug("css-playground", "CSS Playground"),
  keywords: keywordsForSlug("css-playground", "CSS Playground"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CssPlayground"),
});

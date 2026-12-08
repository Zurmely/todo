import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HtmlFormatter = defineTool({
  slug: "html-formatter",
  category: "desenvolvedor",
  title: titleForSlug("html-formatter", "HTML Formatter"),
  description: descriptionForSlug("html-formatter", "HTML Formatter"),
  keywords: keywordsForSlug("html-formatter", "HTML Formatter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HtmlFormatter"),
});

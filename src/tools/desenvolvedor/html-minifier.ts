import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HtmlMinifier = defineTool({
  slug: "html-minifier",
  category: "desenvolvedor",
  title: titleForSlug("html-minifier", "HTML Minifier"),
  description: descriptionForSlug("html-minifier", "HTML Minifier"),
  keywords: keywordsForSlug("html-minifier", "HTML Minifier"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HtmlMinifier"),
});

import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HtmlPlayground = defineTool({
  slug: "html-playground",
  category: "desenvolvedor",
  title: titleForSlug("html-playground", "HTML / CSS / JS Playground"),
  description: descriptionForSlug("html-playground", "HTML / CSS / JS Playground"),
  keywords: keywordsForSlug("html-playground", "HTML / CSS / JS Playground"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HtmlPlayground"),
});

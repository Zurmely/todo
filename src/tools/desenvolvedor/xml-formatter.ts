import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const XmlFormatter = defineTool({
  slug: "xml-formatter",
  category: "desenvolvedor",
  title: titleForSlug("xml-formatter", "XML Formatter"),
  description: descriptionForSlug("xml-formatter", "XML Formatter"),
  keywords: keywordsForSlug("xml-formatter", "XML Formatter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/XmlFormatter"),
});

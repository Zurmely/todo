import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const XmlValidator = defineTool({
  slug: "xml-validator",
  category: "desenvolvedor",
  title: titleForSlug("xml-validator", "XML Validator"),
  description: descriptionForSlug("xml-validator", "XML Validator"),
  keywords: keywordsForSlug("xml-validator", "XML Validator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/XmlValidator"),
});

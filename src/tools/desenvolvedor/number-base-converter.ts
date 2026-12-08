import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const NumberBaseConverter = defineTool({
  slug: "number-base-converter",
  category: "desenvolvedor",
  title: titleForSlug("number-base-converter", "Number Base Converter"),
  description: descriptionForSlug("number-base-converter", "Number Base Converter"),
  keywords: keywordsForSlug("number-base-converter", "Number Base Converter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/NumberBaseConverter"),
});

import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const PxRemConverter = defineTool({
  slug: "px-rem-converter",
  category: "desenvolvedor",
  title: titleForSlug("px-rem-converter", "px ⇄ rem / em Converter"),
  description: descriptionForSlug("px-rem-converter", "px ⇄ rem / em Converter"),
  keywords: keywordsForSlug("px-rem-converter", "px ⇄ rem / em Converter"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/PxRemConverter"),
});

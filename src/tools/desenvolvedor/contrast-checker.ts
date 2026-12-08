import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const ContrastChecker = defineTool({
  slug: "contrast-checker",
  category: "desenvolvedor",
  title: titleForSlug("contrast-checker", "Contrast Checker"),
  description: descriptionForSlug("contrast-checker", "Contrast Checker"),
  keywords: keywordsForSlug("contrast-checker", "Contrast Checker"),
  source: "jellykit",
  priority: "p1",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/ContrastChecker"),
});

import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const ChmodCalculator = defineTool({
  slug: "chmod-calculator",
  category: "desenvolvedor",
  title: titleForSlug("chmod-calculator", "chmod Calculator"),
  description: descriptionForSlug("chmod-calculator", "chmod Calculator"),
  keywords: keywordsForSlug("chmod-calculator", "chmod Calculator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/ChmodCalculator"),
});

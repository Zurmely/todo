import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const DotCase = defineTool({
  slug: "dot-case",
  category: "desenvolvedor",
  title: titleForSlug("dot-case", "dot.case"),
  description: descriptionForSlug("dot-case", "dot.case"),
  keywords: keywordsForSlug("dot-case", "dot.case"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/DotCase"),
});

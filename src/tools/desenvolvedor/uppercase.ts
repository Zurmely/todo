import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const Uppercase = defineTool({
  slug: "uppercase",
  category: "desenvolvedor",
  title: titleForSlug("uppercase", "UPPERCASE"),
  description: descriptionForSlug("uppercase", "UPPERCASE"),
  keywords: keywordsForSlug("uppercase", "UPPERCASE"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/Uppercase"),
});

import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UtmBuilder = defineTool({
  slug: "utm-builder",
  category: "desenvolvedor",
  title: titleForSlug("utm-builder", "UTM Link Builder"),
  description: descriptionForSlug("utm-builder", "UTM Link Builder"),
  keywords: keywordsForSlug("utm-builder", "UTM Link Builder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UtmBuilder"),
});

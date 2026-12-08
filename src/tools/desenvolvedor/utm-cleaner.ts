import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UtmCleaner = defineTool({
  slug: "utm-cleaner",
  category: "desenvolvedor",
  title: titleForSlug("utm-cleaner", "UTM Cleaner"),
  description: descriptionForSlug("utm-cleaner", "UTM Cleaner"),
  keywords: keywordsForSlug("utm-cleaner", "UTM Cleaner"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UtmCleaner"),
});

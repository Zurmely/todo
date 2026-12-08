import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UrlCleaner = defineTool({
  slug: "url-cleaner",
  category: "desenvolvedor",
  title: titleForSlug("url-cleaner", "URL Cleaner"),
  description: descriptionForSlug("url-cleaner", "URL Cleaner"),
  keywords: keywordsForSlug("url-cleaner", "URL Cleaner"),
  source: "jellykit",
  priority: "p1",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UrlCleaner"),
});

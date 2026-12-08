import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const BrowserInfo = defineTool({
  slug: "browser-info",
  category: "desenvolvedor",
  title: titleForSlug("browser-info", "Browser Info"),
  description: descriptionForSlug("browser-info", "Browser Info"),
  keywords: keywordsForSlug("browser-info", "Browser Info"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/BrowserInfo"),
});

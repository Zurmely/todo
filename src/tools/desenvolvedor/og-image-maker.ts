import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const OgImageMaker = defineTool({
  slug: "og-image-maker",
  category: "desenvolvedor",
  title: titleForSlug("og-image-maker", "Open Graph Image (1200×630)"),
  description: descriptionForSlug("og-image-maker", "Open Graph Image (1200×630)"),
  keywords: keywordsForSlug("og-image-maker", "Open Graph Image (1200×630)"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/OgImageMaker"),
});

import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const ViewportUnits = defineTool({
  slug: "viewport-units",
  category: "desenvolvedor",
  title: titleForSlug("viewport-units", "Viewport Unit Calculator"),
  description: descriptionForSlug("viewport-units", "Viewport Unit Calculator"),
  keywords: keywordsForSlug("viewport-units", "Viewport Unit Calculator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/ViewportUnits"),
});

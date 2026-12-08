import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const Tool8pxGrid = defineTool({
  slug: "8px-grid",
  category: "desenvolvedor",
  title: titleForSlug("8px-grid", "8px Grid Calculator"),
  description: descriptionForSlug("8px-grid", "8px Grid Calculator"),
  keywords: keywordsForSlug("8px-grid", "8px Grid Calculator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/Tool8pxGrid"),
});

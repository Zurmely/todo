import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const ClampGenerator = defineTool({
  slug: "clamp-generator",
  category: "desenvolvedor",
  title: titleForSlug("clamp-generator", "CSS clamp() Generator"),
  description: descriptionForSlug("clamp-generator", "CSS clamp() Generator"),
  keywords: keywordsForSlug("clamp-generator", "CSS clamp() Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/ClampGenerator"),
});

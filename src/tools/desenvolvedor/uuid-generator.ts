import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const UuidGenerator = defineTool({
  slug: "uuid-generator",
  category: "desenvolvedor",
  title: titleForSlug("uuid-generator", "UUID Generator"),
  description: descriptionForSlug("uuid-generator", "UUID Generator"),
  keywords: keywordsForSlug("uuid-generator", "UUID Generator"),
  source: "jellykit",
  priority: "p1",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/UuidGenerator"),
});

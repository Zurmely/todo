import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const Rot13 = defineTool({
  slug: "rot13",
  category: "desenvolvedor",
  title: titleForSlug("rot13", "ROT13"),
  description: descriptionForSlug("rot13", "ROT13"),
  keywords: keywordsForSlug("rot13", "ROT13"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/Rot13"),
});

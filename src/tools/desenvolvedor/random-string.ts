import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const RandomString = defineTool({
  slug: "random-string",
  category: "desenvolvedor",
  title: titleForSlug("random-string", "Random String Generator"),
  description: descriptionForSlug("random-string", "Random String Generator"),
  keywords: keywordsForSlug("random-string", "Random String Generator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/RandomString"),
});

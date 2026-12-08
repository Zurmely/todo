import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CodeToImage = defineTool({
  slug: "code-to-image",
  category: "desenvolvedor",
  title: titleForSlug("code-to-image", "Code to Image"),
  description: descriptionForSlug("code-to-image", "Code to Image"),
  keywords: keywordsForSlug("code-to-image", "Code to Image"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CodeToImage"),
});

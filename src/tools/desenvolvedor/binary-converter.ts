import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const BinaryConverter = defineTool({
  slug: "binary-converter",
  category: "desenvolvedor",
  title: titleForSlug("binary-converter", "Text ⇄ Binary"),
  description: descriptionForSlug("binary-converter", "Text ⇄ Binary"),
  keywords: keywordsForSlug("binary-converter", "Text ⇄ Binary"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/BinaryConverter"),
});

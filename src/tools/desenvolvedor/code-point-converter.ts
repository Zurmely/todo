import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const CodePointConverter = defineTool({
  slug: "code-point-converter",
  category: "desenvolvedor",
  title: titleForSlug("code-point-converter", "Text ⇄ Unicode Code Points"),
  description: descriptionForSlug("code-point-converter", "Text ⇄ Unicode Code Points"),
  keywords: keywordsForSlug("code-point-converter", "Text ⇄ Unicode Code Points"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/CodePointConverter"),
});

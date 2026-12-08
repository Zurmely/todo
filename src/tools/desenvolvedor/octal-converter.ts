import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const OctalConverter = defineTool({
  slug: "octal-converter",
  category: "desenvolvedor",
  title: titleForSlug("octal-converter", "Text ⇄ Octal"),
  description: descriptionForSlug("octal-converter", "Text ⇄ Octal"),
  keywords: keywordsForSlug("octal-converter", "Text ⇄ Octal"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/OctalConverter"),
});

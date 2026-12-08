import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const AsciiConverter = defineTool({
  slug: "ascii-converter",
  category: "desenvolvedor",
  title: titleForSlug("ascii-converter", "Text ⇄ ASCII Codes"),
  description: descriptionForSlug("ascii-converter", "Text ⇄ ASCII Codes"),
  keywords: keywordsForSlug("ascii-converter", "Text ⇄ ASCII Codes"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/AsciiConverter"),
});

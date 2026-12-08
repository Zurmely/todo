import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const AsciiTable = defineTool({
  slug: "ascii-table",
  category: "desenvolvedor",
  title: titleForSlug("ascii-table", "ASCII Table"),
  description: descriptionForSlug("ascii-table", "ASCII Table"),
  keywords: keywordsForSlug("ascii-table", "ASCII Table"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/AsciiTable"),
});

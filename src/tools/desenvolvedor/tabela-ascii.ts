import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const TabelaAscii = defineTool({
  slug: "tabela-ascii",
  category: "desenvolvedor",
  title: titleForSlug("tabela-ascii", "Tabela ASCII"),
  description: descriptionForSlug("tabela-ascii", "Tabela ASCII"),
  keywords: keywordsForSlug("tabela-ascii", "Tabela ASCII"),
  source: "4devs",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/TabelaAscii"),
});

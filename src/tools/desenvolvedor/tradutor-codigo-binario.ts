import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const TradutorCodigoBinario = defineTool({
  slug: "tradutor-codigo-binario",
  category: "desenvolvedor",
  title: titleForSlug("tradutor-codigo-binario", "Tradutor de código binário"),
  description: descriptionForSlug("tradutor-codigo-binario", "Tradutor de código binário"),
  keywords: keywordsForSlug("tradutor-codigo-binario", "Tradutor de código binário"),
  source: "4devs",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/TradutorCodigoBinario"),
});

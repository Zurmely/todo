import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const GeradorMetaTags = defineTool({
  slug: "gerador-meta-tags",
  category: "desenvolvedor",
  title: titleForSlug("gerador-meta-tags", "Gerador de Meta Tags"),
  description: descriptionForSlug("gerador-meta-tags", "Gerador de Meta Tags"),
  keywords: keywordsForSlug("gerador-meta-tags", "Gerador de Meta Tags"),
  source: "4devs",
  priority: "p1",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/GeradorMetaTags"),
});

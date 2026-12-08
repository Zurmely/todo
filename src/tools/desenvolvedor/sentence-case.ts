import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SentenceCase = defineTool({
  slug: "sentence-case",
  category: "desenvolvedor",
  title: titleForSlug("sentence-case", "Sentence case"),
  description: descriptionForSlug("sentence-case", "Sentence case"),
  keywords: keywordsForSlug("sentence-case", "Sentence case"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SentenceCase"),
});

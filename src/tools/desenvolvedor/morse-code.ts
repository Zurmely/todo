import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const MorseCode = defineTool({
  slug: "morse-code",
  category: "desenvolvedor",
  title: titleForSlug("morse-code", "Morse Code Translator"),
  description: descriptionForSlug("morse-code", "Morse Code Translator"),
  keywords: keywordsForSlug("morse-code", "Morse Code Translator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/MorseCode"),
});

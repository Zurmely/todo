import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SemverCalculator = defineTool({
  slug: "semver-calculator",
  category: "desenvolvedor",
  title: titleForSlug("semver-calculator", "SemVer Calculator"),
  description: descriptionForSlug("semver-calculator", "SemVer Calculator"),
  keywords: keywordsForSlug("semver-calculator", "SemVer Calculator"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SemverCalculator"),
});

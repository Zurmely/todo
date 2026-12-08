import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const SemverParser = defineTool({
  slug: "semver-parser",
  category: "desenvolvedor",
  title: titleForSlug("semver-parser", "SemVer Parser"),
  description: descriptionForSlug("semver-parser", "SemVer Parser"),
  keywords: keywordsForSlug("semver-parser", "SemVer Parser"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/SemverParser"),
});

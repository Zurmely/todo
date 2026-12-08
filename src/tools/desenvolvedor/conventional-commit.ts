import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const ConventionalCommit = defineTool({
  slug: "conventional-commit",
  category: "desenvolvedor",
  title: titleForSlug("conventional-commit", "Conventional Commit Builder"),
  description: descriptionForSlug("conventional-commit", "Conventional Commit Builder"),
  keywords: keywordsForSlug("conventional-commit", "Conventional Commit Builder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/ConventionalCommit"),
});

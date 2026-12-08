import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const DiffChecker = defineTool({
  slug: "diff-checker",
  category: "desenvolvedor",
  title: titleForSlug("diff-checker", "Diff Checker"),
  description: descriptionForSlug("diff-checker", "Diff Checker"),
  keywords: keywordsForSlug("diff-checker", "Diff Checker"),
  source: "jellykit",
  priority: "p1",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/DiffChecker"),
});

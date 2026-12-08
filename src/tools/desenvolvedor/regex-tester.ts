import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const RegexTester = defineTool({
  slug: "regex-tester",
  category: "desenvolvedor",
  title: titleForSlug("regex-tester", "Regex Tester"),
  description: descriptionForSlug("regex-tester", "Regex Tester"),
  keywords: keywordsForSlug("regex-tester", "Regex Tester"),
  source: "jellykit",
  priority: "p0",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: true,
  island: () => import("@/components/tools/desenvolvedor/islands/RegexTester"),
});

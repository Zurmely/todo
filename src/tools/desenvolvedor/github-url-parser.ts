import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const GithubUrlParser = defineTool({
  slug: "github-url-parser",
  category: "desenvolvedor",
  title: titleForSlug("github-url-parser", "GitHub URL Parser"),
  description: descriptionForSlug("github-url-parser", "GitHub URL Parser"),
  keywords: keywordsForSlug("github-url-parser", "GitHub URL Parser"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/GithubUrlParser"),
});

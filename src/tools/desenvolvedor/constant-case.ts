import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const ConstantCase = defineTool({
  slug: "constant-case",
  category: "desenvolvedor",
  title: titleForSlug("constant-case", "CONSTANT_CASE"),
  description: descriptionForSlug("constant-case", "CONSTANT_CASE"),
  keywords: keywordsForSlug("constant-case", "CONSTANT_CASE"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/ConstantCase"),
});

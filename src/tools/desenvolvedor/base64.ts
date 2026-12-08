import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const Base64 = defineTool({
  slug: "base64",
  category: "desenvolvedor",
  title: titleForSlug("base64", "Base64 Encoder"),
  description: descriptionForSlug("base64", "Base64 Encoder"),
  keywords: keywordsForSlug("base64", "Base64 Encoder"),
  source: "jellykit",
  priority: "p1",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/Base64"),
});

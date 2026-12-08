import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const Base64Decode = defineTool({
  slug: "base64-decode",
  category: "desenvolvedor",
  title: titleForSlug("base64-decode", "Base64 Decoder"),
  description: descriptionForSlug("base64-decode", "Base64 Decoder"),
  keywords: keywordsForSlug("base64-decode", "Base64 Decoder"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/Base64Decode"),
});

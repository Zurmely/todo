import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const Base64Codec = defineTool({
  slug: "base64-codec",
  category: "desenvolvedor",
  title: titleForSlug("base64-codec", "Base64 encode/decode"),
  description: descriptionForSlug("base64-codec", "Base64 encode/decode"),
  keywords: keywordsForSlug("base64-codec", "Base64 encode/decode"),
  source: "4devs",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/Base64Codec"),
});

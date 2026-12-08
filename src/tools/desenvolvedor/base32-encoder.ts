import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const Base32Encoder = defineTool({
  slug: "base32-encoder",
  category: "desenvolvedor",
  title: titleForSlug("base32-encoder", "Base32 Encode / Decode"),
  description: descriptionForSlug("base32-encoder", "Base32 Encode / Decode"),
  keywords: keywordsForSlug("base32-encoder", "Base32 Encode / Decode"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/Base32Encoder"),
});

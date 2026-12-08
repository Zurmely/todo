import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const JwtDecoder = defineTool({
  slug: "jwt-decoder",
  category: "desenvolvedor",
  title: titleForSlug("jwt-decoder", "JWT Decoder"),
  description: descriptionForSlug("jwt-decoder", "JWT Decoder"),
  keywords: keywordsForSlug("jwt-decoder", "JWT Decoder"),
  source: "jellykit",
  priority: "p1",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/JwtDecoder"),
});

import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const MimeLookup = defineTool({
  slug: "mime-lookup",
  category: "desenvolvedor",
  title: titleForSlug("mime-lookup", "MIME Type Lookup"),
  description: descriptionForSlug("mime-lookup", "MIME Type Lookup"),
  keywords: keywordsForSlug("mime-lookup", "MIME Type Lookup"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/MimeLookup"),
});

import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const TimestampConverter = defineTool({
  slug: "timestamp-converter",
  category: "desenvolvedor",
  title: titleForSlug("timestamp-converter", "Timestamp Converter"),
  description: descriptionForSlug("timestamp-converter", "Timestamp Converter"),
  keywords: keywordsForSlug("timestamp-converter", "Timestamp Converter"),
  source: "jellykit",
  priority: "p1",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/TimestampConverter"),
});

import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HttpHeaders = defineTool({
  slug: "http-headers",
  category: "desenvolvedor",
  title: titleForSlug("http-headers", "HTTP Headers Reference"),
  description: descriptionForSlug("http-headers", "HTTP Headers Reference"),
  keywords: keywordsForSlug("http-headers", "HTTP Headers Reference"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HttpHeaders"),
});

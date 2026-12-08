import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const HttpClient = defineTool({
  slug: "http-client",
  category: "desenvolvedor",
  title: titleForSlug("http-client", "HTTP Client"),
  description: descriptionForSlug("http-client", "HTTP Client"),
  keywords: keywordsForSlug("http-client", "HTTP Client"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/HttpClient"),
});

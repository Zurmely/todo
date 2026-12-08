import { defineTool } from "../define";
import { DESENVOLVEDOR_DEPENDS_ON } from "@/lib/desenvolvedor/depends-on";
import {
  descriptionForSlug,
  keywordsForSlug,
  titleForSlug,
} from "@/lib/desenvolvedor/titles";

export const TotpGenerator = defineTool({
  slug: "totp-generator",
  category: "desenvolvedor",
  title: titleForSlug("totp-generator", "2FA Code Generator (TOTP)"),
  description: descriptionForSlug("totp-generator", "2FA Code Generator (TOTP)"),
  keywords: keywordsForSlug("totp-generator", "2FA Code Generator (TOTP)"),
  source: "jellykit",
  priority: "p2",
  dependsOn: [...DESENVOLVEDOR_DEPENDS_ON],
  featured: false,
  island: () => import("@/components/tools/desenvolvedor/islands/TotpGenerator"),
});

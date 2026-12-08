import type { APIRoute } from "astro";

import { categories } from "@/lib/categories";
import { locales, localizePath } from "@/lib/i18n";
import { tools, toolPath } from "@/tools";

function loc(origin: string, path: string): string {
  return new URL(path, `${origin}/`).toString();
}

function xhtmlLinks(origin: string, barePath: string): string {
  return locales
    .map((locale) => {
      const href = loc(origin, localizePath(barePath, locale));
      const hreflang = locale === "pt" ? "pt-BR" : locale;
      return `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`;
    })
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(origin, barePath)}"/>`)
    .join("\n");
}

export const GET: APIRoute = ({ site, url }) => {
  const origin = (site ?? url.origin).toString().replace(/\/$/, "");
  const barePaths = [
    "/",
    "/privacidade",
    "/termos",
    "/sobre",
    ...categories.map((category) => `/${category.slug}`),
    ...tools.map((tool) => toolPath(tool)),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${barePaths
  .flatMap((bare) =>
    locales.map((locale) => {
      const path = localizePath(bare, locale);
      return `  <url>
    <loc>${loc(origin, path)}</loc>
${xhtmlLinks(origin, bare)}
  </url>`;
    }),
  )
  .join("\n")}
</urlset>
`;
  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};

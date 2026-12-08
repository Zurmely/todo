import type { APIRoute } from "astro";

import { categories } from "@/lib/categories";
import { tools, toolPath } from "@/tools";

function loc(origin: string, path: string): string {
  return new URL(path, `${origin}/`).toString();
}

export const GET: APIRoute = ({ site, url }) => {
  const origin = (site ?? url.origin).toString().replace(/\/$/, "");
  const paths = [
    "/",
    "/privacidade",
    "/termos",
    "/sobre",
    ...categories.map((category) => `/${category.slug}`),
    ...tools.map((tool) => toolPath(tool)),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (path) => `  <url>
    <loc>${loc(origin, path)}</loc>
  </url>`,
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

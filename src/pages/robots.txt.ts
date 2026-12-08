import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const lines = [
    "User-agent: *",
    "Allow: /",
    "",
    "# Preview hosts (pages.dev) are noindex via public/_headers.",
  ];

  if (site) {
    const origin = site.toString().replace(/\/$/, "");
    lines.push("", `Sitemap: ${origin}/sitemap.xml`);
  } else {
    lines.push("", "# Set PUBLIC_SITE_URL at build time to emit a Sitemap line here.");
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
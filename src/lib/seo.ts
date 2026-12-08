import type { ToolDefinition } from "@/tools/types";
import { ptBR } from "@/lib/i18n/pt-BR";

export type SeoInput = {
  title: string;
  description: string;
  path: string;
  site?: URL | string | undefined;
};

export function canonicalUrl(path: string, site?: URL | string): string | undefined {
  if (!site) return undefined;
  const origin = typeof site === "string" ? site : site.toString();
  return new URL(path, origin.endsWith("/") ? origin : `${origin}/`).toString();
}

/** Default Open Graph image for the site (1200×630). */
export function defaultOgImage(site?: URL | string): string | undefined {
  return canonicalUrl("/og.svg", site);
}

export function pageTitle(title: string): string {
  if (title === ptBR.siteName) return title;
  return `${title} · ${ptBR.siteName}`;
}

export function toolJsonLd(tool: ToolDefinition, url: string | undefined) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.title,
    description: tool.description,
    applicationCategory: "BrowserApplication",
    operatingSystem: "Any",
    inLanguage: "pt-BR",
    url,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
  };
}

export function webAppJsonLd(url: string | undefined) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: ptBR.siteName,
    description: `${ptBR.tagline} ${ptBR.localFirst}`,
    applicationCategory: "BrowserApplication",
    operatingSystem: "Any",
    inLanguage: "pt-BR",
    url,
  };
}

export function collectionPageJsonLd(
  name: string,
  description: string,
  pageUrl: string | undefined,
  siteUrl: string | undefined,
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    inLanguage: "pt-BR",
    url: pageUrl,
    isPartOf: {
      "@type": "WebSite",
      name: ptBR.siteName,
      url: siteUrl,
    },
  };
}

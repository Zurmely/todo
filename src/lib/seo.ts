import type { Locale } from "@/lib/i18n/locales";
import { defaultLocale, localeMeta, locales } from "@/lib/i18n/locales";
import { localizePath, stripLocalePrefix } from "@/lib/i18n/path";
import type { SharedMessages } from "@/lib/i18n/types";
import type { ToolDefinition } from "@/tools/types";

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

export function pageTitle(title: string, siteName: string): string {
  if (title === siteName) return title;
  return `${title} · ${siteName}`;
}

export function alternateLinks(
  path: string,
  site?: URL | string,
): { locale: Locale; href: string | undefined; ogLocale: string }[] {
  const bare = stripLocalePrefix(path);
  return locales.map((locale) => ({
    locale,
    href: canonicalUrl(localizePath(bare, locale), site),
    ogLocale: localeMeta[locale].ogLocale,
  }));
}

export function toolJsonLd(
  tool: Pick<ToolDefinition, "title" | "description">,
  url: string | undefined,
  inLanguage: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.title,
    description: tool.description,
    applicationCategory: "BrowserApplication",
    operatingSystem: "Any",
    inLanguage,
    url,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
  };
}

export function webAppJsonLd(
  url: string | undefined,
  messages: SharedMessages,
  inLanguage: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: messages.siteName,
    description: `${messages.tagline} ${messages.localFirst}`,
    applicationCategory: "BrowserApplication",
    operatingSystem: "Any",
    inLanguage,
    url,
  };
}

export function collectionPageJsonLd(
  name: string,
  description: string,
  pageUrl: string | undefined,
  siteUrl: string | undefined,
  messages: SharedMessages,
  inLanguage: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    inLanguage,
    url: pageUrl,
    isPartOf: {
      "@type": "WebSite",
      name: messages.siteName,
      url: siteUrl,
    },
  };
}

export function htmlLangFor(locale: Locale = defaultLocale): string {
  return localeMeta[locale].htmlLang;
}

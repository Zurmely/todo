import {
  defaultLocale,
  isPrefixedLocale,
  type Locale,
} from "./locales";

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const withSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return withSlash.replace(/\/+$/, "") || "/";
}

/** Strip `/en`, `/es`, … so `/en/brasil` and `/brasil` share a bare path. */
export function stripLocalePrefix(pathname: string): string {
  const normalized = normalizePathname(pathname);
  const parts = normalized.split("/").filter(Boolean);
  if (parts[0] && isPrefixedLocale(parts[0])) {
    const rest = parts.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return normalized;
}

/**
 * Prefix non-default locales. Portuguese stays unprefixed so existing
 * Brazilian SEO URLs (`/brasil/gerador-cpf`) remain canonical.
 */
export function localizePath(pathname: string, locale: Locale): string {
  const bare = stripLocalePrefix(pathname);
  if (locale === defaultLocale) return bare;
  if (bare === "/") return `/${locale}`;
  return `/${locale}${bare}`;
}

export function localeFromPath(pathname: string): Locale {
  const first = normalizePathname(pathname).split("/").filter(Boolean)[0];
  if (first && isPrefixedLocale(first)) return first;
  return defaultLocale;
}

export function switchLocalePath(pathname: string, next: Locale): string {
  return localizePath(pathname, next);
}

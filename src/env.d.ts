/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  /** Cloudflare Web Analytics site token (beacon). Preferred name. */
  readonly PUBLIC_CF_WEB_ANALYTICS_TOKEN?: string;
  /** Alias for {@link PUBLIC_CF_WEB_ANALYTICS_TOKEN}. */
  readonly PUBLIC_CF_BEACON_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

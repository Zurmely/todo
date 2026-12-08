type AnalyticsEnv = Pick<
  ImportMetaEnv,
  "PUBLIC_CF_WEB_ANALYTICS_TOKEN" | "PUBLIC_CF_BEACON_TOKEN"
> & {
  readonly DEV: boolean;
};

/** Resolves the Cloudflare Web Analytics beacon token from build-time env (testable). */
export function analyticsTokenFromEnv(env: AnalyticsEnv): string | undefined {
  if (env.DEV) return undefined;
  const raw =
    env.PUBLIC_CF_WEB_ANALYTICS_TOKEN ?? env.PUBLIC_CF_BEACON_TOKEN;
  const token = typeof raw === "string" ? raw.trim() : "";
  return token.length > 0 ? token : undefined;
}

export function analyticsToken(): string | undefined {
  return analyticsTokenFromEnv(import.meta.env);
}

export function isAnalyticsEnabled(): boolean {
  return Boolean(analyticsToken());
}
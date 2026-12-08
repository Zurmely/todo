export function analyticsToken(): string | undefined {
  const token = import.meta.env.PUBLIC_CF_BEACON_TOKEN;
  return token && token.length > 0 ? token : undefined;
}

export function isAnalyticsEnabled(): boolean {
  return Boolean(analyticsToken());
}

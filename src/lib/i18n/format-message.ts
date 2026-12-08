import type { SharedMessages } from "./types";

export function interpolate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(vars[key] ?? ""),
  );
}

export function toolsCountLabel(messages: SharedMessages, n: number): string {
  const template =
    n === 1 ? messages.home.toolsCountOne : messages.home.toolsCountOther;
  return interpolate(template, { n });
}

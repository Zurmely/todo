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

export function catalogSizeLabel(messages: SharedMessages, n: number): string {
  const template =
    n === 1 ? messages.home.catalogSizeOne : messages.home.catalogSizeOther;
  return interpolate(template, { n });
}

export function filterCountLabel(
  messages: SharedMessages,
  shown: number,
  total: number,
): string {
  if (shown === total) {
    const template =
      total === 1
        ? messages.category.filterCountSameOne
        : messages.category.filterCountSameOther;
    return interpolate(template, { n: total });
  }
  return interpolate(messages.category.filterCountPartial, { shown, total });
}

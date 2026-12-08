const defaultNumberLocale = "pt-BR";

export function formatNumber(value: number, locale = defaultNumberLocale): string {
  return new Intl.NumberFormat(locale).format(value);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat(defaultNumberLocale, {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatDate(value: Date): string {
  return new Intl.DateTimeFormat(defaultNumberLocale, { dateStyle: "short" }).format(value);
}

export function formatDateTime(value: Date): string {
  return new Intl.DateTimeFormat(defaultNumberLocale, {
    dateStyle: "short",
    timeStyle: "short",
  }).format(value);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${formatNumber(bytes)} B`;
  const units = ["KB", "MB", "GB"] as const;
  let size = bytes / 1024;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${new Intl.NumberFormat(defaultNumberLocale, { maximumFractionDigits: 1 }).format(size)} ${units[unit]}`;
}

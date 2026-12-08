export function daysBetween(a: Date, b: Date): number {
  const ms = Math.abs(b.getTime() - a.getTime());
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function simpleInterest(principal: number, ratePercent: number, months: number): number {
  return (principal * (ratePercent / 100) * months) / 12;
}

export function discountPrice(price: number, percent: number): number {
  return price * (1 - percent / 100);
}

export function tipTotal(bill: number, tipPercent: number): { tip: number; total: number } {
  const tip = (bill * tipPercent) / 100;
  return { tip, total: bill + tip };
}

export function convertMeters(value: number, unit: "m" | "km" | "cm" | "mm" | "mi" | "ft"): number {
  const meters =
    unit === "km"
      ? value * 1000
      : unit === "cm"
        ? value / 100
        : unit === "mm"
          ? value / 1000
          : unit === "mi"
            ? value * 1609.344
            : unit === "ft"
              ? value * 0.3048
              : value;
  return meters;
}

export function fromMeters(meters: number, unit: "m" | "km" | "cm" | "mm" | "mi" | "ft"): number {
  switch (unit) {
    case "km":
      return meters / 1000;
    case "cm":
      return meters * 100;
    case "mm":
      return meters * 1000;
    case "mi":
      return meters / 1609.344;
    case "ft":
      return meters / 0.3048;
    default:
      return meters;
  }
}
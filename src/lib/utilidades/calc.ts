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

export function compoundInterest(principal: number, ratePercentAnnual: number, years: number): number {
  const r = ratePercentAnnual / 100;
  return principal * (1 + r) ** years - principal;
}

export function bmi(weightKg: number, heightM: number): number {
  if (heightM <= 0) throw new Error("Altura inválida.");
  return weightKg / (heightM * heightM);
}

export function average(nums: number[]): number {
  if (!nums.length) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error("Informe inteiro ≥ 0.");
  if (n > 170) throw new Error("Número grande demais.");
  let out = 1;
  for (let i = 2; i <= n; i++) out *= i;
  return out;
}

export function gcd(a: number, b: number): number {
  a = Math.abs(Math.trunc(a));
  b = Math.abs(Math.trunc(b));
  while (b) [a, b] = [b, a % b];
  return a;
}

export function lcm(a: number, b: number): number {
  if (!a || !b) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

export function bytesConvert(value: number, from: "B" | "KB" | "MB" | "GB", to: "B" | "KB" | "MB" | "GB"): number {
  const factors = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3 };
  const bytes = value * factors[from];
  return bytes / factors[to];
}

export function emiMonthly(principal: number, annualRatePercent: number, months: number): number {
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
}

export function ageYears(birth: Date, on: Date): number {
  let age = on.getFullYear() - birth.getFullYear();
  const m = on.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && on.getDate() < birth.getDate())) age--;
  return age;
}

export function safeEvalExpression(expr: string): number {
  const trimmed = expr.replace(/\s/g, "");
  if (!/^[\d.+\-*/%()]+$/.test(trimmed)) {
    throw new Error("Expressão contém caracteres não permitidos.");
  }
  // eslint-disable-next-line no-new-func
  const fn = new Function(`"use strict"; return (${trimmed});`);
  const result = fn();
  if (typeof result !== "number" || !Number.isFinite(result)) {
    throw new Error("Resultado inválido.");
  }
  return result;
}

export function cagr(begin: number, end: number, years: number): number {
  if (begin <= 0 || end <= 0 || years <= 0) return 0;
  return (Math.pow(end / begin, 1 / years) - 1) * 100;
}

export function tdeeMifflin(
  weightKg: number,
  heightCm: number,
  age: number,
  male: boolean,
): number {
  const bmr = male
    ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
    : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  return Math.round(bmr * 1.2);
}

export function fuelCostBrl(km: number, litersPer100km: number, pricePerLiter: number): number {
  return (km / 100) * litersPer100km * pricePerLiter;
}

export function freelanceHourly(monthlyTarget: number, hoursPerMonth: number): number {
  if (hoursPerMonth <= 0) return 0;
  return monthlyTarget / hoursPerMonth;
}

export function inflationAdjusted(amount: number, percent: number): number {
  return amount * (1 + percent / 100);
}

export function hourlyToAnnual(hourly: number, hoursPerWeek = 40): number {
  return hourly * hoursPerWeek * 52;
}

export function annualToHourly(annual: number, hoursPerWeek = 40): number {
  if (hoursPerWeek <= 0) return 0;
  return annual / (hoursPerWeek * 52);
}

export function electricityCostKwh(kwh: number, ratePerKwh: number): number {
  return kwh * ratePerKwh;
}

export function minutesBetweenTimes(start: string, end: string): number {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  if ([sh, sm, eh, em].some((n) => Number.isNaN(n))) return NaN;
  return eh * 60 + em - (sh * 60 + sm);
}

export function addFractions(a: number, b: number, c: number, d: number): string {
  const num = a * d + c * b;
  const den = b * d;
  const g = gcd(Math.abs(num), Math.abs(den));
  return `${num / g}/${den / g}`;
}

export function formatEan13Payload(digits: string): string {
  const d = digits.replace(/\D/g, "");
  if (d.length !== 12 && d.length !== 13) return "Informe 12 ou 13 dígitos.";
  if (d.length === 13) return d;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const n = Number(d[i]);
    sum += i % 2 === 0 ? n : n * 3;
  }
  const check = (10 - (sum % 10)) % 10;
  return d + String(check);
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
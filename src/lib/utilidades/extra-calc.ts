export function modulo(a: number, b: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) throw new Error("Divisor inválido.");
  return a % b;
}

export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

export function percentageChange(from: number, to: number): number {
  if (from === 0) return 0;
  return ((to - from) / Math.abs(from)) * 100;
}

export function proportionSolve(a: number, b: number, c: number): number {
  if (a === 0) throw new Error("a não pode ser zero.");
  return (b * c) / a;
}

export function quadraticRoots(a: number, b: number, c: number): string {
  if (a === 0) throw new Error("a deve ser diferente de zero.");
  const disc = b * b - 4 * a * c;
  if (disc < 0) return "Sem raízes reais.";
  const sqrt = Math.sqrt(disc);
  const x1 = (-b + sqrt) / (2 * a);
  const x2 = (-b - sqrt) / (2 * a);
  return disc === 0 ? `x = ${x1}` : `x₁ = ${x1}, x₂ = ${x2}`;
}

export function roi(gain: number, cost: number): number {
  if (cost === 0) return 0;
  return ((gain - cost) / cost) * 100;
}

export function ruleOf72(ratePercent: number): number {
  if (ratePercent <= 0) return 0;
  return 72 / ratePercent;
}

export function runningPaceMinPerKm(km: number, minutes: number): number {
  if (km <= 0) return 0;
  return minutes / km;
}

export function savingsGoalMonthly(target: number, months: number, current = 0): number {
  if (months <= 0) return 0;
  return (target - current) / months;
}

export function sipFutureValue(monthly: number, annualRate: number, months: number): number {
  const r = annualRate / 100 / 12;
  if (r === 0) return monthly * months;
  return monthly * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
}

export function weightedAverage(values: number[], weights: number[]): number {
  if (values.length !== weights.length || !values.length) return 0;
  let sum = 0;
  let w = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i]! * weights[i]!;
    w += weights[i]!;
  }
  return w === 0 ? 0 : sum / w;
}

export function megapixels(width: number, height: number): number {
  return (width * height) / 1_000_000;
}

export function celsiusToF(c: number): number {
  return (c * 9) / 5 + 32;
}

export function fahrenheitToC(f: number): number {
  return ((f - 32) * 5) / 9;
}

export function kelvinFromC(c: number): number {
  return c + 273.15;
}

export function kmhToMs(kmh: number): number {
  return kmh / 3.6;
}

export function kmhToMph(kmh: number): number {
  return kmh * 0.621371;
}

export function litersToGalUS(l: number): number {
  return l * 0.264172;
}

export function kgToLb(kg: number): number {
  return kg * 2.20462;
}

export function vatAdd(amount: number, percent: number): number {
  return amount * (1 + percent / 100);
}

export function vatRemove(amount: number, percent: number): number {
  return amount / (1 + percent / 100);
}

export function unitPrice(total: number, qty: number): number {
  if (qty <= 0) return 0;
  return total / qty;
}

export function splitBill(total: number, people: number, tipPercent: number): number {
  if (people <= 0) return 0;
  const withTip = total * (1 + tipPercent / 100);
  return withTip / people;
}

export function workingDaysBetween(start: Date, end: Date): number {
  let count = 0;
  const d = new Date(start);
  d.setHours(0, 0, 0, 0);
  const endD = new Date(end);
  endD.setHours(0, 0, 0, 0);
  while (d <= endD) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) count++;
    d.setDate(d.getDate() + 1);
  }
  return count;
}

export function isoWeekNumber(d: Date): number {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

export function formatUpcA(digits: string): string {
  const d = digits.replace(/\D/g, "");
  if (d.length !== 11 && d.length !== 12) return "Informe 11 ou 12 dígitos.";
  if (d.length === 12) return d;
  let sum = 0;
  for (let i = 0; i < 11; i++) {
    const n = Number(d[i]);
    sum += i % 2 === 0 ? n * 3 : n;
  }
  const check = (10 - (sum % 10)) % 10;
  return d + String(check);
}

export function randomHexColor(): string {
  const n = Math.floor(Math.random() * 0xffffff);
  return `#${n.toString(16).padStart(6, "0")}`;
}

export function relativeTimePt(from: Date, to: Date): string {
  const sec = Math.round((to.getTime() - from.getTime()) / 1000);
  const abs = Math.abs(sec);
  const future = sec < 0;
  const suffix = future ? "no futuro" : "atrás";
  if (abs < 60) return `há ${abs} segundos`.replace("há", future ? "em" : "há");
  const min = Math.round(abs / 60);
  if (min < 60) return `${future ? "em" : "há"} ${min} minutos ${future ? "" : suffix}`.trim();
  const hrs = Math.round(abs / 3600);
  if (hrs < 48) return `${future ? "em" : "há"} ${hrs} horas ${future ? "" : suffix}`.trim();
  const days = Math.round(abs / 86400);
  return `${future ? "em" : "há"} ${days} dias ${future ? "" : suffix}`.trim();
}

export function formatWifiQr(ssid: string, password: string, hidden = false): string {
  const esc = (s: string) => s.replace(/([\\;,:"])/g, "\\$1");
  return `WIFI:T:WPA;S:${esc(ssid)};P:${esc(password)};H:${hidden ? "true" : "false"};;`;
}
import { randomDigits, randomInt } from "./digits";

const BRANDS = [
  { name: "Visa", prefix: "4" },
  { name: "Mastercard", prefix: "5" },
] as const;

export type CreditCardBrand = (typeof BRANDS)[number]["name"];

export type GeneratedCard = {
  number: string;
  masked: string;
  brand: CreditCardBrand;
  valid: boolean;
};

function luhnCheckDigit(body: string): string {
  let sum = 0;
  let double = true;
  for (let i = body.length - 1; i >= 0; i--) {
    let digit = Number(body[i]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }
  const mod = sum % 10;
  return mod === 0 ? "0" : String(10 - mod);
}

export function isValidCreditCard(input: string): boolean {
  const digits = input.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  const body = digits.slice(0, -1);
  return digits === body + luhnCheckDigit(body);
}

function maskCard(number: string): string {
  const last4 = number.slice(-4);
  return `**** **** **** ${last4}`;
}

export function generateCreditCard(options: { brand?: CreditCardBrand } = {}): GeneratedCard {
  const brand =
    BRANDS.find((b) => b.name === options.brand) ?? BRANDS[randomInt(BRANDS.length)]!;
  let body = brand.prefix + randomDigits(14);
  body = body.slice(0, 15);
  const number = body + luhnCheckDigit(body);
  return {
    number,
    masked: maskCard(number),
    brand: brand.name,
    valid: true,
  };
}
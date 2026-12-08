const MS_DIA = 86_400_000;

export function parseIsoDate(iso: string): Date {
  if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new Error("Data inválida. Use AAAA-MM-DD.");
  }
  const year = Number(iso.slice(0, 4));
  const month = Number(iso.slice(5, 7));
  const day = Number(iso.slice(8, 10));
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error("Data inválida.");
  }
  return date;
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addUtcDays(date: Date, days: number): Date {
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

export function addUtcYears(date: Date, years: number): Date {
  const next = new Date(date.getTime());
  next.setUTCFullYear(next.getUTCFullYear() + years);
  return next;
}

export function inclusiveDays(from: Date, to: Date): number {
  return Math.floor((to.getTime() - from.getTime()) / MS_DIA) + 1;
}

export function anosCompletos(admissao: Date, ref: Date): number {
  if (ref < admissao) return 0;
  let anos = ref.getUTCFullYear() - admissao.getUTCFullYear();
  const aniversario = new Date(
    Date.UTC(admissao.getUTCFullYear() + anos, admissao.getUTCMonth(), admissao.getUTCDate()),
  );
  if (ref < aniversario) anos -= 1;
  return Math.max(0, anos);
}

/**
 * Avos CLT: o mês conta se houver pelo menos 15 dias trabalhados no mês,
 * no intervalo [inicio, fim] inclusive.
 */
export function avosNoIntervalo(inicio: Date, fim: Date): number {
  if (fim < inicio) return 0;
  let avos = 0;
  let year = inicio.getUTCFullYear();
  let month = inicio.getUTCMonth();
  const endYear = fim.getUTCFullYear();
  const endMonth = fim.getUTCMonth();

  while (year < endYear || (year === endYear && month <= endMonth)) {
    const monthStart = new Date(Date.UTC(year, month, 1));
    const monthEnd = new Date(Date.UTC(year, month + 1, 0));
    const from = inicio > monthStart ? inicio : monthStart;
    const to = fim < monthEnd ? fim : monthEnd;
    if (inclusiveDays(from, to) >= 15) avos += 1;
    month += 1;
    if (month > 11) {
      month = 0;
      year += 1;
    }
  }
  return avos;
}

export function inicioPeriodoAquisitivo(admissao: Date, ref: Date): Date {
  if (ref < admissao) return admissao;
  let inicio = admissao;
  while (true) {
    const proximo = addUtcYears(inicio, 1);
    if (proximo > ref) return inicio;
    inicio = proximo;
  }
}

export function jan1Utc(year: number): Date {
  return new Date(Date.UTC(year, 0, 1));
}

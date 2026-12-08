/** Parse "1-3,5,7-9" into zero-based page indexes given pageCount. */
export function parsePageRanges(
  input: string,
  pageCount: number,
): { ok: true; pages: number[] } | { ok: false; message: string } {
  const trimmed = input.trim();
  if (!trimmed) {
    return { ok: false, message: "Informe ao menos um intervalo de páginas." };
  }

  const pages = new Set<number>();
  const parts = trimmed.split(",").map((p) => p.trim()).filter(Boolean);

  for (const part of parts) {
    if (part.includes("-")) {
      const [aRaw, bRaw] = part.split("-").map((s) => s.trim());
      const a = Number(aRaw);
      const b = Number(bRaw);
      if (!Number.isFinite(a) || !Number.isFinite(b) || a < 1 || b < 1) {
        return { ok: false, message: `Intervalo inválido: “${part}”.` };
      }
      const start = Math.min(a, b);
      const end = Math.max(a, b);
      for (let n = start; n <= end; n++) {
        if (n > pageCount) {
          return {
            ok: false,
            message: `A página ${n} não existe (o PDF tem ${pageCount} páginas).`,
          };
        }
        pages.add(n - 1);
      }
    } else {
      const n = Number(part);
      if (!Number.isFinite(n) || n < 1) {
        return { ok: false, message: `Página inválida: “${part}”.` };
      }
      if (n > pageCount) {
        return {
          ok: false,
          message: `A página ${n} não existe (o PDF tem ${pageCount} páginas).`,
        };
      }
      pages.add(n - 1);
    }
  }

  return { ok: true, pages: [...pages].sort((x, y) => x - y) };
}

export function formatPageList(pages: number[]): string {
  return pages.map((p) => p + 1).join(", ");
}
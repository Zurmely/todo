export function unixToDate(msOrSec: string, unit: "auto" | "s" | "ms"): { ok: true; iso: string; local: string } | { ok: false; message: string } {
  const raw = msOrSec.trim();
  if (!raw) return { ok: false, message: "Informe um timestamp." };
  const n = Number(raw);
  if (Number.isNaN(n)) return { ok: false, message: "Timestamp numérico inválido." };
  let ms = n;
  if (unit === "s" || (unit === "auto" && raw.length <= 10)) ms = n * 1000;
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return { ok: false, message: "Data inválida." };
  return {
    ok: true,
    iso: d.toISOString(),
    local: d.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
  };
}

export function dateToUnix(iso: string, unit: "s" | "ms"): { ok: true; value: string } | { ok: false; message: string } {
  if (!iso.trim()) return { ok: false, message: "Informe uma data." };
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { ok: false, message: "Data inválida." };
  const v = unit === "s" ? Math.floor(d.getTime() / 1000) : d.getTime();
  return { ok: true, value: String(v) };
}
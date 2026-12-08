import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

import { formatCurrency, formatDate } from "@/lib/format";

import type { InvoiceTotals, LineItem } from "./invoice-math";

type DocumentKind =
  | "invoice"
  | "receipt"
  | "quote"
  | "credit-note"
  | "proforma"
  | "purchase-order"
  | "packing-slip"
  | "expense-report"
  | "simple-bill"
  | "timesheet-invoice";

export type BusinessDocPayload = {
  kind: DocumentKind;
  title: string;
  number: string;
  issuedAt: Date;
  seller: string;
  buyer: string;
  notes: string;
  items: LineItem[];
  totals: InvoiceTotals;
  extra?: Record<string, string>;
};

export async function buildBusinessPdf(payload: BusinessDocPayload): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595, 842]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const margin = 48;
  let y = 800;

  const draw = (text: string, x: number, size = 11, useBold = false) => {
    page.drawText(text, {
      x,
      y,
      size,
      font: useBold ? bold : font,
      color: rgb(0.1, 0.1, 0.1),
    });
    y -= size + 6;
  };

  draw(payload.title, margin, 20, true);
  draw(`Número: ${payload.number}`, margin);
  draw(`Data: ${formatDate(payload.issuedAt)}`, margin);
  y -= 8;
  draw("De:", margin, 12, true);
  draw(payload.seller, margin);
  draw("Para:", margin, 12, true);
  draw(payload.buyer, margin);
  y -= 8;
  draw("Itens", margin, 13, true);

  for (const item of payload.items) {
    const line = `${item.description || "Item"} — ${item.quantity} × ${formatCurrency(item.unitPrice)}`;
    draw(line.slice(0, 90), margin, 10);
  }

  y -= 6;
  draw(`Subtotal: ${formatCurrency(payload.totals.subtotal)}`, margin);
  draw(`Desconto: ${formatCurrency(payload.totals.discount)}`, margin);
  draw(`Impostos: ${formatCurrency(payload.totals.tax)}`, margin);
  draw(`Total: ${formatCurrency(payload.totals.total)}`, margin, 12, true);

  if (payload.notes) {
    y -= 8;
    draw("Observações:", margin, 12, true);
    draw(payload.notes.slice(0, 500), margin, 10);
  }

  if (payload.extra) {
    y -= 8;
    for (const [key, value] of Object.entries(payload.extra)) {
      draw(`${key}: ${value}`.slice(0, 100), margin, 10);
    }
  }

  draw("Documento gerado no navegador. Não substitui documento fiscal oficial.", margin, 8);

  return pdf.save();
}
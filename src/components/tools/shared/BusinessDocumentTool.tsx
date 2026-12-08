import { useMemo, useState } from "react";
import { toast } from "sonner";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBlob } from "@/lib/client/download";
import { formatCurrency } from "@/lib/format";
import {
  computeInvoiceTotals,
  newLineItem,
  type LineItem,
} from "@/lib/negocios/invoice-math";
import { buildBusinessPdf } from "@/lib/negocios/pdf";

const DOC_TITLES: Record<string, string> = {
  invoice: "Fatura",
  receipt: "Recibo",
  quote: "Orçamento",
  "credit-note": "Nota de crédito",
  proforma: "Fatura proforma",
  "purchase-order": "Ordem de compra",
  "packing-slip": "Romaneio de entrega",
  "expense-report": "Relatório de despesas",
  "simple-bill": "Conta simples",
  "timesheet-invoice": "Fatura de horas",
};

export function BusinessDocumentTool({ docKind }: { docKind: string }) {
  const [number, setNumber] = useState("001");
  const [seller, setSeller] = useState("");
  const [buyer, setBuyer] = useState("");
  const [notes, setNotes] = useState("");
  const [discount, setDiscount] = useState("0");
  const [tax, setTax] = useState("0");
  const [items, setItems] = useState<LineItem[]>([newLineItem()]);
  const [error, setError] = useState("");

  const totals = useMemo(
    () =>
      computeInvoiceTotals(
        items,
        Number(discount.replace(",", ".")) || 0,
        Number(tax.replace(",", ".")) || 0,
      ),
    [items, discount, tax],
  );

  function updateItem(id: string, patch: Partial<LineItem>) {
    setItems((list) => list.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  async function downloadPdf() {
    if (!seller.trim() || !buyer.trim()) {
      setError("Informe remetente e destinatário.");
      return;
    }
  if (items.every((i) => !i.description.trim())) {
      setError("Adicione ao menos um item com descrição.");
      return;
    }
    setError("");
    const bytes = await buildBusinessPdf({
      kind: docKind as never,
      title: DOC_TITLES[docKind] ?? "Documento",
      number,
      issuedAt: new Date(),
      seller,
      buyer,
      notes,
      items,
      totals,
    });
    downloadBlob(
      `${docKind}-${number}.pdf`,
      new Blob([new Uint8Array(bytes)], { type: "application/pdf" }),
    );
    toast.success("PDF gerado no navegador.");
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="doc-number">Número</Label>
          <Input id="doc-number" value={number} onChange={(e) => setNumber(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="discount">Desconto (%)</Label>
          <Input id="discount" value={discount} onChange={(e) => setDiscount(e.target.value)} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="seller">De (emissor)</Label>
          <Textarea id="seller" value={seller} onChange={(e) => setSeller(e.target.value)} rows={3} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="buyer">Para (cliente)</Label>
          <Textarea id="buyer" value={buyer} onChange={(e) => setBuyer(e.target.value)} rows={3} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="tax">Impostos (%)</Label>
          <Input id="tax" value={tax} onChange={(e) => setTax(e.target.value)} />
        </div>
      </div>

      <ResultPanel title="Itens">
        <UsageItems items={items} onChange={updateItem} onAdd={() => setItems((l) => [...l, newLineItem()])} />
      </ResultPanel>

      <ResultPanel title="Totais">
        <p className="text-sm">Subtotal: {formatCurrency(totals.subtotal)}</p>
        <p className="text-sm">Total: {formatCurrency(totals.total)}</p>
        <CopyButton text={formatCurrency(totals.total)} label="Copiar total" />
      </ResultPanel>

      <div className="space-y-2">
        <Label htmlFor="notes">Observações</Label>
        <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} />
      </div>

      {error ? <p className="text-destructive text-sm">{error}</p> : null}
      <Button type="button" onClick={() => void downloadPdf()}>
        Baixar PDF
      </Button>
    </div>
  );
}

function UsageItems({
  items,
  onChange,
  onAdd,
}: {
  items: LineItem[];
  onChange: (id: string, patch: Partial<LineItem>) => void;
  onAdd: () => void;
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="grid gap-2 sm:grid-cols-4">
          <Input
            placeholder="Descrição"
            value={item.description}
            onChange={(e) => onChange(item.id, { description: e.target.value })}
            className="sm:col-span-2"
          />
          <Input
            type="number"
            min={0}
            placeholder="Qtd"
            value={item.quantity}
            onChange={(e) => onChange(item.id, { quantity: Number(e.target.value) })}
          />
          <Input
            type="number"
            min={0}
            step="0.01"
            placeholder="Preço"
            value={item.unitPrice}
            onChange={(e) => onChange(item.id, { unitPrice: Number(e.target.value) })}
          />
        </div>
      ))}
      <Button type="button" variant="outline" onClick={onAdd}>
        Adicionar item
      </Button>
    </div>
  );
}
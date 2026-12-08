import { useState } from "react";
import { toast } from "sonner";

import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBlob } from "@/lib/client/download";
import { buildBusinessPdf } from "@/lib/negocios/pdf";
import { computeInvoiceTotals, newLineItem } from "@/lib/negocios/invoice-math";

export function GeradorCurriculoTool() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [summary, setSummary] = useState("");
  const [experience, setExperience] = useState("");
  const [error, setError] = useState("");

  async function exportPdf() {
    if (!name.trim()) {
      setError("Informe pelo menos o nome.");
      return;
    }
    setError("");
    const totals = computeInvoiceTotals([newLineItem()], 0, 0);
    const bytes = await buildBusinessPdf({
      kind: "simple-bill",
      title: `Currículo — ${name}`,
      number: "CV",
      issuedAt: new Date(),
      seller: `${name}\n${email}\n${phone}`,
      buyer: summary,
      notes: experience,
      items: [
        {
          id: "1",
          description: "Resumo profissional",
          quantity: 1,
          unitPrice: 0,
        },
      ],
      totals,
    });
    downloadBlob(
      "curriculo.pdf",
      new Blob([new Uint8Array(bytes)], { type: "application/pdf" }),
    );
    toast.success("PDF gerado localmente.");
  }

  return (
    <div className="space-y-4">
      <ResumeFields {...{ name, setName, email, setEmail, phone, setPhone, summary, setSummary, experience, setExperience }} />
      {error ? <p className="text-destructive text-sm">{error}</p> : null}
      <Button type="button" onClick={() => void exportPdf()}>
        Baixar currículo em PDF
      </Button>
      <ResultPanel title="Dica">
        <p className="text-muted-foreground text-sm">
          Preencha experiência e resumo em português. O PDF é montado no navegador e não é enviado a servidores.
        </p>
      </ResultPanel>
    </div>
  );
}

function ResumeFields(props: {
  name: string;
  setName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  summary: string;
  setSummary: (v: string) => void;
  experience: string;
  setExperience: (v: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id="name" label="Nome completo" value={props.name} onChange={props.setName} />
      <Field id="email" label="E-mail" value={props.email} onChange={props.setEmail} />
      <Field id="phone" label="Telefone" value={props.phone} onChange={props.setPhone} />
      <Area id="summary" label="Resumo" value={props.summary} onChange={props.setSummary} />
      <Area id="experience" label="Experiência" value={props.experience} onChange={props.setExperience} />
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function Area({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-2 sm:col-span-2">
      <Label htmlFor={id}>{label}</Label>
      <Textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} rows={4} />
    </div>
  );
}
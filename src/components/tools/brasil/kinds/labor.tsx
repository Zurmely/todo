import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  calcularClt,
  calcularFerias,
  calcularRescisao,
  calcularSalarioLiquido,
  calcularSimplesNacional,
  formatarResumoClt,
  formatarResumoFerias,
  formatarResumoFgts,
  formatarResumoRescisao,
  formatarResumoSimples,
  projetarFgts,
} from "@/lib/brasil";

import { BrasilShell, FieldBox, SummaryCard } from "./shared";

function MoneyField({
  label,
  value,
  setValue,
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <Input className="mt-2" inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} />
    </div>
  );
}

function num(s: string) {
  return Number(s.replace(",", "."));
}

export function FeriasTool() {
  const [salario, setSalario] = useState("3000");
  const [text, setText] = useState("");
  return (
    <BrasilShell>
      <FieldBox>
        <MoneyField label="Salário bruto (R$)" value={salario} setValue={setSalario} />
        <Button type="button" onClick={() => setText(formatarResumoFerias(calcularFerias({ salario: num(salario) })))}>
          Calcular férias
        </Button>
      </FieldBox>
      {text ? <SummaryCard text={text} /> : null}
    </BrasilShell>
  );
}

export function RescisaoTool() {
  const [salario, setSalario] = useState("3000");
  const [admissao, setAdmissao] = useState("2020-01-10");
  const [demissao, setDemissao] = useState("2026-01-10");
  const [text, setText] = useState("");
  return (
    <BrasilShell>
      <FieldBox>
        <MoneyField label="Salário" value={salario} setValue={setSalario} />
        <div>
          <Label>Admissão</Label>
          <Input className="mt-2" type="date" value={admissao} onChange={(e) => setAdmissao(e.target.value)} />
        </div>
        <div>
          <Label>Demissão</Label>
          <Input className="mt-2" type="date" value={demissao} onChange={(e) => setDemissao(e.target.value)} />
        </div>
        <Button
          type="button"
          onClick={() =>
            setText(
              formatarResumoRescisao(
                calcularRescisao({
                  salario: num(salario),
                  dataAdmissao: admissao,
                  dataDemissao: demissao,
                  motivo: "dispensa-sem-justa-causa",
                }),
              ),
            )
          }
        >
          Calcular rescisão
        </Button>
      </FieldBox>
      {text ? <SummaryCard text={text} /> : null}
    </BrasilShell>
  );
}

export function CltTool() {
  const [salario, setSalario] = useState("3000");
  const [text, setText] = useState("");
  return (
    <BrasilShell>
      <FieldBox>
        <MoneyField label="Salário base" value={salario} setValue={setSalario} />
        <Button type="button" onClick={() => setText(formatarResumoClt(calcularClt({ salario: num(salario) })))}>
          Simular holerite CLT
        </Button>
      </FieldBox>
      {text ? <SummaryCard text={text} /> : null}
    </BrasilShell>
  );
}

export function FgtsTool() {
  const [salario, setSalario] = useState("3000");
  const [meses, setMeses] = useState("12");
  const [text, setText] = useState("");
  return (
    <BrasilShell>
      <FieldBox>
        <MoneyField label="Salário" value={salario} setValue={setSalario} />
        <div>
          <Label>Meses</Label>
          <Input className="mt-2" value={meses} onChange={(e) => setMeses(e.target.value)} />
        </div>
        <Button
          type="button"
          onClick={() =>
            setText(
              formatarResumoFgts(
                projetarFgts({
                  salario: num(salario),
                  meses: Number(meses),
                }),
              ),
            )
          }
        >
          Projetar FGTS
        </Button>
      </FieldBox>
      {text ? <SummaryCard text={text} /> : null}
    </BrasilShell>
  );
}

export function SalarioLiquidoTool() {
  const [salario, setSalario] = useState("5000");
  const [text, setText] = useState("");
  return (
    <BrasilShell>
      <FieldBox>
        <MoneyField label="Salário bruto" value={salario} setValue={setSalario} />
        <Button
          type="button"
          onClick={() => setText(calcularSalarioLiquido({ salarioBruto: num(salario) }).resumoTexto)}
        >
          Calcular líquido
        </Button>
      </FieldBox>
      {text ? <SummaryCard text={text} /> : null}
    </BrasilShell>
  );
}

export function SimplesNacionalTool() {
  const [receita, setReceita] = useState("360000");
  const [text, setText] = useState("");
  return (
    <BrasilShell>
      <FieldBox>
        <MoneyField label="Receita bruta 12 meses" value={receita} setValue={setReceita} />
        <Button
          type="button"
          onClick={() =>
            setText(
              formatarResumoSimples(
                calcularSimplesNacional({
                  anexo: "I",
                  rbt12: num(receita),
                  receitaMes: num(receita) / 12,
                  folha12: num(receita) * 0.28,
                }),
              ),
            )
          }
        >
          Estimar Simples
        </Button>
      </FieldBox>
      {text ? <SummaryCard text={text} /> : null}
    </BrasilShell>
  );
}

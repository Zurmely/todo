import { useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  BANCOS,
  cepForGenerator,
  CONTRATO_SOCIAL_DISCLAIMER,
  contratoSocialFilename,
  findBancos,
  formatCep,
  generateContaBancaria,
  generateCreditCard,
  generateEmpresa,
  generatePerson,
  isValidContaBancaria,
  isValidCreditCard,
  lookupCep,
  renderContratoSocial,
  validateNfeChave,
} from "@/lib/brasil";
import { downloadBlob } from "@/lib/client/download";

import { BrasilShell, FieldBox, SummaryCard, ValidateField } from "./shared";

export function EmpresaTool() {
  const [json, setJson] = useState("");
  return (
    <BrasilShell>
      <FieldBox>
        <Button type="button" onClick={() => setJson(JSON.stringify(generateEmpresa(), null, 2))}>
          Gerar empresa fictícia
        </Button>
      </FieldBox>
      {json ? (
        <ResultPanel title="JSON">
          <Textarea readOnly rows={14} value={json} className="font-mono text-xs" />
          <CopyButton text={json} />
        </ResultPanel>
      ) : null}
    </BrasilShell>
  );
}

export function GeradorContaTool() {
  const [banco, setBanco] = useState("001");
  const [out, setOut] = useState("");
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <Label>Banco (COMPE)</Label>
        <Input className="mt-2" value={banco} onChange={(e) => setBanco(e.target.value)} />
        <Button type="button" onClick={() => setOut(JSON.stringify(generateContaBancaria(banco), null, 2))}>
          Gerar conta
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}

export function ValidadorContaTool() {
  const [banco, setBanco] = useState("001");
  const [agencia, setAgencia] = useState("");
  const [conta, setConta] = useState("");
  const [digito, setDigito] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);
  return (
    <BrasilShell>
      <FieldBox>
        <Label>Banco</Label>
        <Input className="mt-2" value={banco} onChange={(e) => setBanco(e.target.value)} />
        <Label className="mt-2">Agência</Label>
        <Input value={agencia} onChange={(e) => setAgencia(e.target.value)} />
        <Label className="mt-2">Conta</Label>
        <Input value={conta} onChange={(e) => setConta(e.target.value)} />
        <Label className="mt-2">Dígito</Label>
        <Input value={digito} onChange={(e) => setDigito(e.target.value)} />
        <Button
          type="button"
          className="mt-2"
          onClick={() =>
            setValid(isValidContaBancaria({ banco, agencia, conta, digito }))
          }
        >
          Validar
        </Button>
        {valid !== null ? (
          <p className={valid ? "text-green-600" : "text-destructive"}>
            {valid ? "Conta válida" : "Inválida"}
          </p>
        ) : null}
      </FieldBox>
    </BrasilShell>
  );
}

export function ConsultaBancoTool() {
  const [q, setQ] = useState("341");
  const hits = findBancos(q).slice(0, 8);
  return (
    <BrasilShell>
      <FieldBox>
        <Label>Código ou nome</Label>
        <Input className="mt-2" value={q} onChange={(e) => setQ(e.target.value)} />
      </FieldBox>
      <ResultPanel title={`${hits.length} resultado(s)`}>
        <ul className="space-y-1 text-sm">
          {hits.map((b) => (
            <li key={b.codigo}>
              {b.codigo} — {b.nome}
            </li>
          ))}
        </ul>
        <p className="text-muted-foreground text-xs">Tabela local com {BANCOS.length} bancos.</p>
      </ResultPanel>
    </BrasilShell>
  );
}

export function ConsultaCepTool() {
  const [cep, setCep] = useState("");
  const [result, setResult] = useState("");
  return (
    <BrasilShell>
      <ValidateField
        label="CEP"
        value={cep}
        setValue={setCep}
        onValidate={() => {
          const r = lookupCep(cep);
          setResult(
            r.found
              ? `${r.address.logradouro}, ${r.address.bairro} — ${r.address.localidade}/${r.address.uf}`
              : r.message,
          );
        }}
        valid={result ? !result.includes("informe") : null}
        message={result || ""}
      />
    </BrasilShell>
  );
}

export function GeradorCepTool() {
  const [out, setOut] = useState("");
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <Button
          type="button"
          onClick={() => {
            const raw = String(10000000 + Math.floor(Math.random() * 89999999));
            const { cepMascarado, address } = cepForGenerator(raw);
            setOut(
              address
                ? `${cepMascarado} — ${address.logradouro}, ${address.localidade}/${address.uf}`
                : `${formatCep(raw)} (fictício)`,
            );
          }}
        >
          Gerar CEP fictício
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}

export function ContratoSocialTool() {
  const [text, setText] = useState("");
  return (
    <BrasilShell>
      <FieldBox>
        <Button
          type="button"
          onClick={() =>
            setText(
              renderContratoSocial(
                {
                  razaoSocial: "Empresa Exemplo LTDA",
                  cnpj: "00.000.000/0001-91",
                  endereco: "Rua Fictícia, 100 — São Paulo/SP",
                  cidade: "São Paulo",
                  uf: "SP",
                  capital: 10000,
                  socios: [{ nome: "Sócio A", cpf: "***.***.***-**", quotas: 100 }],
                },
                "md",
              ),
            )
          }
        >
          Gerar modelo
        </Button>
      </FieldBox>
      {text ? (
        <>
          <SummaryCard text={text} />
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              downloadBlob(
                contratoSocialFilename("Empresa Exemplo", "md"),
                new Blob([text], { type: "text/markdown;charset=utf-8" }),
              )
            }
          >
            Baixar .md
          </Button>
          <p className="text-muted-foreground text-sm">{CONTRATO_SOCIAL_DISCLAIMER}</p>
        </>
      ) : null}
    </BrasilShell>
  );
}

export function ValidadorNfeTool() {
  const [value, setValue] = useState("");
  const [msg, setMsg] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);
  return (
    <BrasilShell>
      <FieldBox>
        <Label>Chave de acesso (44 dígitos)</Label>
        <Input className="mt-2 font-mono" value={value} onChange={(e) => setValue(e.target.value)} />
        <Button
          type="button"
          onClick={() => {
            const r = validateNfeChave(value);
            if (r.ok) {
              setValid(true);
              setMsg(`UF ${r.campos.uf} — modelo ${r.campos.modelo}`);
            } else {
              setValid(false);
              setMsg(r.error);
            }
          }}
        >
          Validar chave
        </Button>
        {valid !== null ? <p>{msg}</p> : null}
      </FieldBox>
    </BrasilShell>
  );
}

export function GeradorCartaoTool() {
  const [out, setOut] = useState("");
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <Button type="button" onClick={() => setOut(JSON.stringify(generateCreditCard(), null, 2))}>
          Gerar cartão de teste (Luhn)
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}

export function ValidadorCartaoTool() {
  const [value, setValue] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);
  return (
    <BrasilShell>
      <ValidateField
        label="Número do cartão"
        value={value}
        setValue={setValue}
        onValidate={() => setValid(isValidCreditCard(value))}
        valid={valid}
        message={valid ? "Luhn válido" : "Inválido"}
      />
    </BrasilShell>
  );
}

export function GeradorPessoaTool() {
  const [json, setJson] = useState("");
  return (
    <BrasilShell>
      <FieldBox>
        <Button type="button" onClick={() => setJson(JSON.stringify(generatePerson(), null, 2))}>
          Gerar pessoa fictícia
        </Button>
      </FieldBox>
      {json ? <SummaryCard text={json} /> : null}
    </BrasilShell>
  );
}
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  generateCertidao,
  generateCnh,
  generateCnpj,
  generateCpf,
  generateIe,
  generatePis,
  generateRg,
  generateTitulo,
  isValidCertidao,
  isValidCnh,
  isValidCnpj,
  isValidCpf,
  isValidIe,
  isValidPis,
  isValidRg,
  isValidTitulo,
} from "@/lib/brasil";

import {
  BrasilShell,
  FieldBox,
  MaskToggle,
  ValidateField,
  useMasked,
} from "./shared";

type GenOpts = { masked?: boolean; region?: number; alphanumeric?: boolean; uf?: string };

function Generator({
  generate,
  extra,
}: {
  generate: (opts: GenOpts) => string;
  extra?: React.ReactNode;
}) {
  const [masked, setMasked] = useMasked(true);
  const [out, setOut] = useState("");
  const [opts, setOpts] = useState<GenOpts>({});

  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        {extra}
        <MaskToggle masked={masked} setMasked={setMasked} />
        <Button
          type="button"
          onClick={() => setOut(generate({ ...opts, masked }))}
        >
          Gerar
        </Button>
      </FieldBox>
      <HiddenOpts opts={opts} setOpts={setOpts} />
    </BrasilShell>
  );
}

function HiddenOpts({
  opts: _opts,
  setOpts: _setOpts,
}: {
  opts: GenOpts;
  setOpts: (o: GenOpts) => void;
}) {
  return null;
}

function Validator({
  validate,
  label,
}: {
  validate: (v: string) => boolean;
  label: string;
}) {
  const [value, setValue] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);

  return (
    <BrasilShell>
      <ValidateField
        label={label}
        value={value}
        setValue={setValue}
        onValidate={() => setValid(validate(value))}
        valid={valid}
        message={valid ? "Válido (checksum local)" : "Inválido"}
      />
    </BrasilShell>
  );
}

export function GeradorCpfTool() {
  const [masked, setMasked] = useMasked(true);
  const [region, setRegion] = useState("random");
  const [out, setOut] = useState("");
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <div>
          <Label>Região fiscal (9º dígito)</Label>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Aleatório" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="random">Aleatório</SelectItem>
              {Array.from({ length: 10 }, (_, i) => (
                <SelectItem key={i} value={String(i)}>
                  {i}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <MaskToggle masked={masked} setMasked={setMasked} />
        <Button
          type="button"
          onClick={() =>
            setOut(
              generateCpf({
                masked,
                region: region === "random" ? undefined : Number(region),
              }),
            )
          }
        >
          Gerar CPF
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}

export function ValidadorCpfTool() {
  return <Validator label="CPF" validate={isValidCpf} />;
}

export function GeradorCnpjTool() {
  const [masked, setMasked] = useMasked(true);
  const [out, setOut] = useState("");
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <MaskToggle masked={masked} setMasked={setMasked} />
        <Button type="button" onClick={() => setOut(generateCnpj({ masked }))}>
          Gerar CNPJ
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}

export function ValidadorCnpjTool() {
  return <Validator label="CNPJ" validate={isValidCnpj} />;
}

export function CnpjAlfanumericoTool() {
  const [masked, setMasked] = useMasked(true);
  const [out, setOut] = useState("");
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <MaskToggle masked={masked} setMasked={setMasked} />
        <Button
          type="button"
          onClick={() => setOut(generateCnpj({ masked, alphanumeric: true }))}
        >
          Gerar CNPJ alfanumérico
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}

export const GeradorRgTool = () => (
  <Generator generate={({ masked }) => generateRg({ masked })} />
);
export const ValidadorRgTool = () => <Validator label="RG" validate={isValidRg} />;
export const GeradorCnhTool = () => (
  <Generator generate={({ masked }) => generateCnh({ masked })} />
);
export const ValidadorCnhTool = () => <Validator label="CNH" validate={isValidCnh} />;
export const GeradorPisTool = () => (
  <Generator generate={({ masked }) => generatePis({ masked })} />
);
export const ValidadorPisTool = () => <Validator label="PIS/PASEP" validate={isValidPis} />;
export const GeradorTituloTool = () => (
  <Generator generate={({ masked }) => generateTitulo({ masked })} />
);
export const ValidadorTituloTool = () => (
  <Validator label="Título de eleitor" validate={isValidTitulo} />
);
export const GeradorCertidaoTool = () => {
  const [masked, setMasked] = useMasked(true);
  const [out, setOut] = useState("");
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <MaskToggle masked={masked} setMasked={setMasked} />
        <Button
          type="button"
          onClick={() => setOut(generateCertidao({ masked }))}
        >
          Gerar certidão
        </Button>
      </FieldBox>
    </BrasilShell>
  );
};
export const ValidadorCertidaoTool = () => (
  <Validator label="Certidão (CNJ)" validate={isValidCertidao} />
);

export function GeradorIeTool() {
  const [uf, setUf] = useState("SP");
  const [masked, setMasked] = useMasked(true);
  const [out, setOut] = useState("");
  const UFS = [
    "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
  ];
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <div>
          <Label>UF</Label>
          <Select value={uf} onValueChange={setUf}>
            <SelectTrigger className="mt-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {UFS.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <MaskToggle masked={masked} setMasked={setMasked} />
        <Button
          type="button"
          onClick={() => setOut(generateIe(uf, { masked }))}
        >
          Gerar IE
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}

export function ValidadorIeTool() {
  const [uf, setUf] = useState("SP");
  const [value, setValue] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);
  const UFS = [
    "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
  ];
  return (
    <BrasilShell>
      <FieldBox>
        <div>
          <Label>UF</Label>
          <Select value={uf} onValueChange={setUf}>
            <SelectTrigger className="mt-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {UFS.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Inscrição estadual</Label>
          <Input
            className="mt-2"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
        <Button type="button" onClick={() => setValid(isValidIe(uf, value))}>
          Validar
        </Button>
        {valid !== null ? (
          <p className={valid ? "text-green-600" : "text-destructive"}>
            {valid ? "Válido (checksum local)" : "Inválido"}
          </p>
        ) : null}
      </FieldBox>
    </BrasilShell>
  );
}
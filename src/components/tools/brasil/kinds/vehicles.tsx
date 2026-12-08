import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  generatePlaca,
  generateRenavam,
  generateVeiculo,
  isValidPlaca,
  isValidRenavam,
} from "@/lib/brasil";

import { BrasilShell, FieldBox, ValidateField, useMasked } from "./shared";

export function GeradorPlacaTool() {
  const [masked, setMasked] = useMasked(true);
  const [out, setOut] = useState("");
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <div className="flex items-center gap-2">
          <input
            id="merco"
            type="checkbox"
            checked={masked}
            onChange={(e) => setMasked(e.target.checked)}
          />
          <Label htmlFor="merco">Formato Mercosul</Label>
        </div>
        <Button
          type="button"
          onClick={() => setOut(generatePlaca({ format: masked ? "mercosul" : "antiga" }))}
        >
          Gerar placa
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}

export function ValidadorPlacaTool() {
  const [value, setValue] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);
  return (
    <BrasilShell>
      <ValidateField
        label="Placa"
        value={value}
        setValue={setValue}
        onValidate={() => setValid(isValidPlaca(value))}
        valid={valid}
        message={valid ? "Placa válida" : "Inválida"}
      />
    </BrasilShell>
  );
}

export function GeradorRenavamTool() {
  const [out, setOut] = useState("");
  return (
    <BrasilShell output={out || undefined}>
      <FieldBox>
        <Button type="button" onClick={() => setOut(generateRenavam())}>
          Gerar RENAVAM
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}

export function ValidadorRenavamTool() {
  const [value, setValue] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);
  return (
    <BrasilShell>
      <ValidateField
        label="RENAVAM"
        value={value}
        setValue={setValue}
        onValidate={() => setValid(isValidRenavam(value))}
        valid={valid}
        message={valid ? "RENAVAM válido" : "Inválido"}
      />
    </BrasilShell>
  );
}

export function GeradorVeiculoTool() {
  const [json, setJson] = useState("");
  return (
    <BrasilShell output={json || undefined}>
      <FieldBox>
        <Button type="button" onClick={() => setJson(JSON.stringify(generateVeiculo(), null, 2))}>
          Gerar veículo fictício
        </Button>
      </FieldBox>
    </BrasilShell>
  );
}
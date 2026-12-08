import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import {
  estimateEntropyBits,
  entropyLabel,
  generatePassword,
  type PasswordOptions,
} from "@/lib/seguranca/password";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState<Omit<PasswordOptions, "length">>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const bits = useMemo(
    () => estimateEntropyBits({ ...opts, length }),
    [opts, length],
  );
  const strength = entropyLabel(bits);

  function regenerate() {
    try {
      setPassword(generatePassword({ ...opts, length }));
      setError("");
    } catch (e) {
      setPassword("");
      setError(e instanceof Error ? e.message : "Opções inválidas.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="generated-password">Senha gerada</Label>
        <Input id="generated-password" value={password} readOnly className="font-mono" />
        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={regenerate}>
            Gerar nova senha
          </Button>
          {password ? <CopyButton text={password} /> : null}
        </div>
        {error ? <p className="text-destructive text-sm">{error}</p> : null}
        {password ? (
          <Badge variant="secondary">
            Entropia ≈ {Math.round(bits)} bits — {strength}
          </Badge>
        ) : null}
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Comprimento: {length}</Label>
          <Slider min={6} max={64} step={1} value={[length]} onValueChange={([v]) => setLength(v ?? 16)} />
        </div>
        <Option
          id="upper"
          label="Maiúsculas (A–Z)"
          checked={opts.uppercase}
          onChange={(v) => setOpts((o) => ({ ...o, uppercase: v }))}
        />
        <Option
          id="lower"
          label="Minúsculas (a–z)"
          checked={opts.lowercase}
          onChange={(v) => setOpts((o) => ({ ...o, lowercase: v }))}
        />
        <Option
          id="nums"
          label="Números"
          checked={opts.numbers}
          onChange={(v) => setOpts((o) => ({ ...o, numbers: v }))}
        />
        <Option
          id="sym"
          label="Símbolos"
          checked={opts.symbols}
          onChange={(v) => setOpts((o) => ({ ...o, symbols: v }))}
        />
      </div>
      <p className="text-muted-foreground text-sm">
        A senha é gerada com Web Crypto no seu navegador. Nada é enviado a um servidor.
      </p>
    </div>
  );
}

function Option({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} checked={checked} onCheckedChange={(v) => onChange(v === true)} />
      <Label htmlFor={id}>{label}</Label>
    </div>
  );
}

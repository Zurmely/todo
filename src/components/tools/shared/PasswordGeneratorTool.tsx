import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  estimateOfflineCrackTime,
  generatePassphrase,
  generatePassword,
  generatePin,
  generateSecretKey,
  passphraseEntropyBits,
  estimateEntropyBits,
} from "@/lib/seguranca/password";

type Variant = "default" | "pin" | "passphrase" | "hex" | "base64";

export function PasswordGeneratorTool({
  variant = "default",
}: {
  variant?: Variant;
}) {
  const [length, setLength] = useState(16);
  const [count, setCount] = useState(1);
  const [lowercase, setLowercase] = useState(true);
  const [uppercase, setUppercase] = useState(true);
  const [digits, setDigits] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(true);
  const [wordCount, setWordCount] = useState(4);
  const [pinLength, setPinLength] = useState(6);
  const [keyBits, setKeyBits] = useState(256);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState("");

  const entropy = useMemo(() => {
    if (variant === "passphrase") return passphraseEntropyBits(wordCount);
    if (variant === "pin") return Math.log2(10) * pinLength;
    if (variant === "hex" || variant === "base64") return keyBits;
    return estimateEntropyBits({
      length,
      lowercase,
      uppercase,
      numbers: digits,
      symbols,
      excludeSimilar,
    });
  }, [
    variant,
    wordCount,
    pinLength,
    keyBits,
    length,
    lowercase,
    uppercase,
    digits,
    symbols,
    excludeSimilar,
  ]);

  function generate() {
    try {
      setError("");
      const total = Math.min(50, Math.max(1, count));
      const list: string[] = [];
      for (let i = 0; i < total; i += 1) {
        if (variant === "pin") list.push(generatePin(pinLength));
        else if (variant === "passphrase") {
          list.push(
            generatePassphrase({
              wordCount,
              separator: "-",
              capitalize: false,
            }),
          );
        } else if (variant === "hex") {
          list.push(generateSecretKey({ bits: keyBits, format: "hex" }));
        } else if (variant === "base64") {
          list.push(generateSecretKey({ bits: keyBits, format: "base64" }));
        } else {
          list.push(
            generatePassword({
              length,
              lowercase,
              uppercase,
              numbers: digits,
              symbols,
              excludeSimilar,
            }),
          );
        }
      }
      setResults(list);
    } catch {
      setError("Selecione ao menos um tipo de caractere.");
    }
  }

  const activeTab =
    variant === "pin"
      ? "pin"
      : variant === "passphrase"
        ? "passphrase"
        : variant === "hex" || variant === "base64"
          ? "secret"
          : "password";

  return (
    <div className="space-y-6">
      <Tabs value={activeTab}>
        <TabsList>
          <TabsTrigger value="password" disabled={variant !== "default"}>
            Senha
          </TabsTrigger>
          <TabsTrigger value="passphrase" disabled={variant !== "passphrase"}>
            Frase
          </TabsTrigger>
          <TabsTrigger value="pin" disabled={variant !== "pin"}>
            PIN
          </TabsTrigger>
          <TabsTrigger value="secret" disabled={variant !== "hex" && variant !== "base64"}>
            Chave
          </TabsTrigger>
        </TabsList>

        <TabsContent value="password" className="space-y-4">
          <div className="space-y-2">
            <Label>Comprimento: {length}</Label>
            <Slider
              min={6}
              max={128}
              value={[length]}
              onValueChange={(v) => setLength(v[0] ?? 16)}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={lowercase} onCheckedChange={(v) => setLowercase(!!v)} />
              Minúsculas
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={uppercase} onCheckedChange={(v) => setUppercase(!!v)} />
              Maiúsculas
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={digits} onCheckedChange={(v) => setDigits(!!v)} />
              Números
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox checked={symbols} onCheckedChange={(v) => setSymbols(!!v)} />
              Símbolos
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={excludeSimilar}
                onCheckedChange={(v) => setExcludeSimilar(!!v)}
              />
              Evitar caracteres parecidos (i, l, 1, O, 0)
            </label>
          </div>
        </TabsContent>

        <TabsContent value="passphrase" className="space-y-2">
          <Label htmlFor="words">Palavras: {wordCount}</Label>
          <Slider
            min={3}
            max={12}
            value={[wordCount]}
            onValueChange={(v) => setWordCount(v[0] ?? 4)}
          />
        </TabsContent>

        <TabsContent value="pin" className="space-y-2">
          <Label>Dígitos: {pinLength}</Label>
          <Slider
            min={4}
            max={12}
            value={[pinLength]}
            onValueChange={(v) => setPinLength(v[0] ?? 6)}
          />
        </TabsContent>

        <TabsContent value="secret" className="space-y-2">
          <Label>Bits: {keyBits}</Label>
          <Slider
            min={128}
            max={512}
            step={64}
            value={[keyBits]}
            onValueChange={(v) => setKeyBits(v[0] ?? 256)}
          />
        </TabsContent>
      </Tabs>

      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-2">
          <Label htmlFor="qty">Quantidade</Label>
          <Input
            id="qty"
            type="number"
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-28"
          />
        </div>
        <Button type="button" onClick={generate}>
          Gerar
        </Button>
      </div>

      {error ? <p className="text-destructive text-sm">{error}</p> : null}

      <ResultPanel title="Força estimada">
        <p className="text-muted-foreground text-sm">
          Entropia: {entropy.toFixed(1)} bits — tempo offline aproximado:{" "}
          {estimateOfflineCrackTime(entropy)}
        </p>
      </ResultPanel>

      {results.length > 0 ? (
        <ResultPanel title="Resultado">
          <ul className="space-y-2 font-mono text-sm">
            {results.map((item) => (
              <li key={item} className="flex flex-wrap items-center gap-2 break-all">
                <span>{item}</span>
                <CopyButton text={item} />
              </li>
            ))}
          </ul>
        </ResultPanel>
      ) : null}
    </div>
  );
}
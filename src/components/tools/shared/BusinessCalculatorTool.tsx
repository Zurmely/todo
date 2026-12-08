import { useMemo, useState } from "react";

import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency, formatNumber } from "@/lib/format";
import { calculators } from "@/lib/negocios/calculators";

export function BusinessCalculatorTool({ calcId }: { calcId: string }) {
  const def = calculators[calcId];
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const results = useMemo(() => {
    if (!def) return null;
    const parsed: Record<string, number> = {};
    for (const field of def.fields) {
      const raw = values[field.id]?.trim() ?? "";
      if (!raw) return null;
      const num = Number(raw.replace(",", "."));
      if (!Number.isFinite(num)) return null;
      parsed[field.id] = num;
    }
    return def.compute(parsed);
  }, [def, values]);

  if (!def) {
    return <p className="text-destructive text-sm">Calculadora não configurada.</p>;
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {def.fields.map((field) => (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id}>{field.label}</Label>
            <Input
              id={field.id}
              inputMode="decimal"
              value={values[field.id] ?? ""}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, [field.id]: e.target.value }))
              }
            />
          </div>
        ))}
      </div>
      <Button
        type="button"
        onClick={() =>
          setError(
            results ? "" : "Preencha todos os campos com números válidos.",
          )
        }
      >
        Calcular
      </Button>
      {error ? <p className="text-destructive text-sm">{error}</p> : null}
      {results ? (
        <ResultPanel title="Resultado">
          <dl className="space-y-2">
            {Object.entries(results).map(([key, value]) => (
              <div key={key} className="flex justify-between gap-4 text-sm">
                <dt>{def.resultLabels[key] ?? key}</dt>
                <dd className="font-medium">
                  {typeof value === "number"
                    ? key.includes("cpc") ||
                      key.includes("cpm") ||
                      key.includes("commission") ||
                      key.includes("price") ||
                      key.includes("profit") ||
                      key.includes("revenue")
                      ? formatCurrency(value)
                      : formatNumber(value)
                    : value}
                </dd>
              </div>
            ))}
          </dl>
        </ResultPanel>
      ) : null}
    </div>
  );
}
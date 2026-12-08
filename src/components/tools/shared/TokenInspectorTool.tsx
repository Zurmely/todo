import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function decodeJwt(token: string): Record<string, string> | null {
  const parts = token.trim().split(".");
  if (parts.length < 2) return null;
  try {
    const decode = (part: string) =>
      JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
    const header = decode(parts[0]);
    const payload = decode(parts[1]);
    return {
      header: JSON.stringify(header, null, 2),
      payload: JSON.stringify(payload, null, 2),
      signature: parts[2] ? "presente (não verificado neste navegador)" : "ausente",
    };
  } catch {
    return null;
  }
}

export function TokenInspectorTool() {
  const [token, setToken] = useState("");
  const [error, setError] = useState("");

  const decoded = useMemo(() => {
    if (!token.trim()) return null;
    return decodeJwt(token);
  }, [token]);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="token">JWT / token</Label>
        <Textarea id="token" value={token} onChange={(e) => setToken(e.target.value)} rows={5} />
      </div>
      <Button
        type="button"
        onClick={() => setError(token.trim() && !decoded ? "Token JWT inválido ou incompleto." : "")}
      >
        Inspecionar
      </Button>
      {error ? <p className="text-destructive text-sm">{error}</p> : null}
      {decoded ? (
        <ResultPanel title="Partes decodificadas">
          {Object.entries(decoded).map(([key, value]) => (
            <div key={key} className="space-y-1">
              <p className="font-medium text-sm capitalize">{key}</p>
              <pre className="bg-muted overflow-x-auto rounded-md p-3 text-xs">{value}</pre>
              <CopyButton text={value} />
            </div>
          ))}
        </ResultPanel>
      ) : null}
    </div>
  );
}
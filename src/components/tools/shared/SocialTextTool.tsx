import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/CopyButton";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PLATFORM_LIMITS } from "@/lib/social/platforms";

function formatCaption(text: string): string {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n\n");
}

function formatHashtags(text: string): string {
  const tags = text
    .split(/[\s,;]+/)
    .map((t) => t.trim().replace(/^#+/, ""))
    .filter(Boolean);
  return tags.map((t) => `#${t}`).join(" ");
}

function splitThread(text: string, max = PLATFORM_LIMITS.xPost): string[] {
  const words = text.trim().split(/\s+/);
  const chunks: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > max) {
      if (current) chunks.push(current);
      current = word;
    } else current = next;
  }
  if (current) chunks.push(current);
  return chunks;
}

const NICK_ADJECTIVES = ["Neon", "Rápido", "Sábio", "Místico", "Cyber", "Doce"];
const NICK_NOUNS = ["Lobo", "Falcon", "Pixel", "Ninja", "Cometa", "Echo"];

function generateNick(): string {
  const a = NICK_ADJECTIVES[Math.floor(Math.random() * NICK_ADJECTIVES.length)];
  const n = NICK_NOUNS[Math.floor(Math.random() * NICK_NOUNS.length)];
  const num = Math.floor(Math.random() * 900) + 100;
  return `${a}${n}${num}`;
}

export function SocialTextTool({ mode }: { mode: string }) {
  const [input, setInput] = useState("");
  const [nicks, setNicks] = useState<string[]>([]);

  const output = useMemo(() => {
    if (mode === "caption" || mode === "line-break") return formatCaption(input);
    if (mode === "hashtag") return formatHashtags(input);
    if (mode === "thread-split") return splitThread(input).join("\n---\n");
    return input;
  }, [input, mode]);

  const counts = useMemo(() => {
    const len = input.length;
    return [
      { label: "Instagram", value: len, max: PLATFORM_LIMITS.instagramCaption },
      { label: "X / Twitter", value: len, max: PLATFORM_LIMITS.xPost },
      { label: "LinkedIn", value: len, max: PLATFORM_LIMITS.linkedInPost },
    ];
  }, [input]);

  return (
    <div className="space-y-4">
      {mode === "character-counter" ? (
        <ResultPanel title="Contagem por plataforma">
          <ul className="space-y-1 text-sm">
            {counts.map((c) => (
              <li key={c.label}>
                {c.label}: {c.value}/{c.max}{" "}
                {c.value > c.max ? <span className="text-destructive">(excedeu)</span> : null}
              </li>
            ))}
          </ul>
        </ResultPanel>
      ) : null}

      {mode === "nicks" ? (
        <button
          type="button"
          className="text-primary text-sm underline"
          onClick={() => setNicks(Array.from({ length: 10 }, () => generateNick()))}
        >
          Gerar 10 nicks
        </button>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="social-text">Texto</Label>
        <Textarea id="social-text" value={input} onChange={(e) => setInput(e.target.value)} rows={8} />
      </div>

      {mode !== "nicks" && output ? (
        <ResultPanel title="Resultado">
          <p className="whitespace-pre-wrap text-sm">{output}</p>
          <CopyButton text={output} />
        </ResultPanel>
      ) : null}

      {mode === "nicks" && nicks.length > 0 ? (
        <ResultPanel title="Sugestões">
          <ul className="space-y-1 font-mono text-sm">
            {nicks.map((n) => (
              <li key={n} className="flex items-center gap-2">
                {n} <CopyButton text={n} />
              </li>
            ))}
          </ul>
        </ResultPanel>
      ) : null}
    </div>
  );
}
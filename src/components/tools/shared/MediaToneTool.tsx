import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export function MediaToneTool({ operation }: { operation: string }) {
  const ctxRef = useRef<AudioContext | null>(null);
  const [freq, setFreq] = useState(440);
  const [beat, setBeat] = useState(4);
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => void ctxRef.current?.close(), []);

  function stop() {
    void ctxRef.current?.close();
    ctxRef.current = null;
    setPlaying(false);
  }

  function play() {
    stop();
    const ctx = new AudioContext();
    ctxRef.current = ctx;
    setPlaying(true);

    if (operation.includes("binaural")) {
      const left = ctx.createOscillator();
      const right = ctx.createOscillator();
      const merger = ctx.createChannelMerger(2);
      const gain = ctx.createGain();
      gain.gain.value = 0.08;
      left.frequency.value = freq;
      right.frequency.value = freq + beat;
      left.connect(merger, 0, 0);
      right.connect(merger, 0, 1);
      merger.connect(gain).connect(ctx.destination);
      left.start();
      right.start();
      return;
    }

    if (operation.includes("dtmf")) {
      playDtmf(ctx, freq);
      return;
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.value = 0.1;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    if (operation.includes("sweep")) {
      osc.frequency.exponentialRampToValueAtTime(freq * 4, ctx.currentTime + 4);
    }
  }

  return (
    <div className="space-y-4">
      <MotionRow label="Frequência (Hz)" value={freq} onChange={setFreq} max={2000} />
      {operation.includes("binaural") ? (
        <MotionRow label="Batida (Hz)" value={beat} onChange={setBeat} max={40} />
      ) : null}
      {operation.includes("dtmf") ? (
        <div className="space-y-2">
          <Label htmlFor="dtmf">Tecla DTMF (0-9, *, #)</Label>
          <Input
            id="dtmf"
            maxLength={1}
            onChange={(e) => {
              const code = dtmfForKey(e.target.value);
              if (code) setFreq(code);
            }}
          />
        </div>
      ) : null}
      <div className="flex gap-2">
        <Button type="button" onClick={play}>
          {playing ? "Reiniciar" : "Tocar"}
        </Button>
        <Button type="button" variant="outline" onClick={stop}>
          Parar
        </Button>
      </div>
    </div>
  );
}

function MotionRow({
  label,
  value,
  onChange,
  max,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  max: number;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}: {value}</Label>
      <Slider min={20} max={max} value={[value]} onValueChange={(v) => onChange(v[0] ?? value)} />
    </div>
  );
}

function dtmfForKey(key: string): number | null {
  const map: Record<string, number> = {
    "1": 697,
    "2": 697,
    "3": 697,
    "4": 770,
    "5": 770,
    "6": 770,
    "7": 852,
    "8": 852,
    "9": 852,
    "*": 941,
    "0": 941,
    "#": 941,
  };
  return map[key] ?? null;
}

function playDtmf(ctx: AudioContext, low: number) {
  const o1 = ctx.createOscillator();
  const o2 = ctx.createOscillator();
  const gain = ctx.createGain();
  gain.gain.value = 0.1;
  o1.frequency.value = low;
  o2.frequency.value = low + 1209;
  o1.connect(gain);
  o2.connect(gain);
  gain.connect(ctx.destination);
  o1.start();
  o2.start();
  setTimeout(() => {
    o1.stop();
    o2.stop();
  }, 400);
}
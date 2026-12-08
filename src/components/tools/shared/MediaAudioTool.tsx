import { useState } from "react";
import { toast } from "sonner";

import { DropZone } from "@/components/tools/DropZone";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { downloadBlob } from "@/lib/client/download";
import {
  audioBufferToWav,
  decodeAudioFile,
  sliceAudioBuffer,
} from "@/lib/midia/wav";

export function MediaAudioTool({ operation }: { operation: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [info, setInfo] = useState("");
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(10);
  const [volume, setVolume] = useState(100);
  const [processing, setProcessing] = useState(false);

  async function inspect(f: File) {
    setFile(f);
    const buffer = await decodeAudioFile(f);
    setEnd(Math.floor(buffer.duration));
    setInfo(
      `Duração: ${buffer.duration.toFixed(2)}s — Canais: ${buffer.numberOfChannels} — Taxa: ${buffer.sampleRate} Hz`,
    );
  }

  async function process() {
    if (!file) {
      toast.error("Selecione um arquivo de áudio.");
      return;
    }
    setProcessing(true);
    try {
      let buffer = await decodeAudioFile(file);
      if (operation.includes("trimmer") || operation.includes("trim")) {
        buffer = sliceAudioBuffer(buffer, start, end);
      }
      if (operation.includes("volume") || operation.includes("normalize")) {
        buffer = applyGain(buffer, volume / 100);
      }
      if (operation.includes("reverse")) {
        buffer = reverseBuffer(buffer);
      }
      if (operation.includes("mono") || operation.includes("stereo")) {
        buffer = toMono(buffer);
      }
      const wav = audioBufferToWav(buffer);
      downloadBlob(`${operation}.wav`, wav);
      toast.success("Áudio exportado como WAV.");
    } catch {
      toast.error("Não foi possível processar o áudio neste navegador.");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="space-y-4">
      <DropZone accept="audio/*" onFiles={(files) => files[0] && void inspect(files[0])} />
      {info ? <ResultPanel title="Informações"><p className="text-sm">{info}</p></ResultPanel> : null}
      {(operation.includes("trimmer") || operation.includes("trim")) && (
        <MarketSlider label="Início (s)" value={start} onChange={setStart} max={end} />
      )}
      {(operation.includes("trimmer") || operation.includes("trim")) && (
        <MarketSlider label="Fim (s)" value={end} onChange={setEnd} max={Math.max(end, start + 1)} />
      )}
      {(operation.includes("volume") || operation.includes("normalize")) && (
        <MarketSlider label="Ganho %" value={volume} onChange={setVolume} max={200} />
      )}
      {operation.includes("spectrogram") || operation.includes("waveform") ? (
        <p className="text-muted-foreground text-sm">
          Visualização completa depende do canvas; exporte WAV para inspecionar em ferramentas locais.
        </p>
      ) : null}
      <Button type="button" disabled={processing} onClick={() => void process()}>
        {processing ? "Processando…" : "Processar e baixar WAV"}
      </Button>
    </div>
  );
}

function MarketSlider({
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
      <Slider min={0} max={max} value={[value]} onValueChange={(v) => onChange(v[0] ?? 0)} />
    </div>
  );
}

function applyGain(buffer: AudioBuffer, gain: number): AudioBuffer {
  const out = new AudioBuffer({
    length: buffer.length,
    numberOfChannels: buffer.numberOfChannels,
    sampleRate: buffer.sampleRate,
  });
  for (let ch = 0; ch < buffer.numberOfChannels; ch += 1) {
    const data = buffer.getChannelData(ch);
    const copy = out.getChannelData(ch);
    for (let i = 0; i < data.length; i += 1) copy[i] = data[i] * gain;
  }
  return out;
}

function reverseBuffer(buffer: AudioBuffer): AudioBuffer {
  const out = new AudioBuffer({
    length: buffer.length,
    numberOfChannels: buffer.numberOfChannels,
    sampleRate: buffer.sampleRate,
  });
  for (let ch = 0; ch < buffer.numberOfChannels; ch += 1) {
    out.copyToChannel(buffer.getChannelData(ch).slice().reverse(), ch);
  }
  return out;
}

function toMono(buffer: AudioBuffer): AudioBuffer {
  const out = new AudioBuffer({
    length: buffer.length,
    numberOfChannels: 1,
    sampleRate: buffer.sampleRate,
  });
  const mono = out.getChannelData(0);
  for (let i = 0; i < buffer.length; i += 1) {
    let sum = 0;
    for (let ch = 0; ch < buffer.numberOfChannels; ch += 1) {
      sum += buffer.getChannelData(ch)[i];
    }
    mono[i] = sum / buffer.numberOfChannels;
  }
  return out;
}
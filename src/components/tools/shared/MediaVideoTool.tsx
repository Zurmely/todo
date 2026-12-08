import { useRef, useState } from "react";
import { toast } from "sonner";

import { DropZone } from "@/components/tools/DropZone";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { downloadBlob } from "@/lib/client/download";

export function MediaVideoTool({ operation }: { operation: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [meta, setMeta] = useState("");
  const [time, setTime] = useState(0);

  function load(files: File[]) {
    const f = files[0];
    if (!f) return;
    setFile(f);
    const objectUrl = URL.createObjectURL(f);
    setUrl(objectUrl);
  }

  function onLoaded() {
    const video = videoRef.current;
    if (!video) return;
    setMeta(
      `Duração: ${video.duration.toFixed(2)}s — ${video.videoWidth}×${video.videoHeight} — tipo: ${file?.type || "?"}`,
    );
  }

  function captureFrame() {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const draw = () => {
      ctx.drawImage(video, 0, 0);
      canvas.toBlob((blob) => blob && downloadBlob("frame.png", blob), "image/png");
    };
    video.addEventListener("seeked", draw, { once: true });
  }

  async function recordClip() {
    const video = videoRef.current;
    if (!video || !file) {
      toast.error("Carregue um vídeo primeiro.");
      return;
    }
    try {
      const stream = (
        video as HTMLVideoElement & { captureStream?: () => MediaStream }
      ).captureStream?.();
      if (!stream) {
        toast.error("Este navegador não suporta captura do vídeo.");
        return;
      }
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        downloadBlob(`${operation}.webm`, new Blob(chunks, { type: "video/webm" }));
      };
      recorder.start();
      video.currentTime = 0;
      await video.play();
      setTimeout(() => {
        recorder.stop();
        video.pause();
      }, Math.min(10000, video.duration * 1000));
    } catch {
      toast.error("Falha ao regravar o vídeo.");
    }
  }

  return (
    <div className="space-y-4">
      <DropZone accept="video/*" onFiles={load} />
      {url ? (
        <video ref={videoRef} src={url} controls className="w-full rounded-md" onLoadedMetadata={onLoaded} />
      ) : null}
      {meta ? <ResultPanel title="Metadados"><p className="text-sm">{meta}</p></ResultPanel> : null}
      {operation.includes("frame") || operation.includes("thumbnails") ? (
        <div className="flex flex-wrap items-end gap-3">
          <div className="space-y-2">
            <Label htmlFor="time">Tempo (s)</Label>
            <Input id="time" type="number" min={0} value={time} onChange={(e) => setTime(Number(e.target.value))} />
          </div>
          <Button type="button" onClick={captureFrame}>
            Capturar frame
          </Button>
        </div>
      ) : null}
      {operation.includes("compress") ||
      operation.includes("convert") ||
      operation.includes("mute") ||
      operation.includes("trim") ? (
        <Button type="button" onClick={() => void recordClip()}>
          Exportar WebM (trilha atual do player)
        </Button>
      ) : null}
    </div>
  );
}
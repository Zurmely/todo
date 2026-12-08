import { useRef, useState } from "react";
import { toast } from "sonner";

import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { downloadBlob } from "@/lib/client/download";

export function MediaRecorderTool({ mode }: { mode: string }) {
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const [preview, setPreview] = useState("");
  const [recording, setRecording] = useState(false);

  async function start() {
    try {
      const constraints =
        mode.includes("screen")
          ? ({ video: true, audio: true } as MediaStreamConstraints)
          : mode.includes("webcam")
            ? { video: true, audio: true }
            : { audio: true };
      const stream = mode.includes("screen")
        ? await navigator.mediaDevices.getDisplayMedia(constraints)
        : await navigator.mediaDevices.getUserMedia(constraints);
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType });
        setPreview(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      toast.error("Permissão negada ou dispositivo indisponível.");
    }
  }

  function stop() {
    mediaRef.current?.stop();
    setRecording(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button type="button" onClick={() => void start()} disabled={recording}>
          Gravar
        </Button>
        <Button type="button" variant="outline" onClick={stop} disabled={!recording}>
          Parar
        </Button>
      </div>
      {preview ? (
        <ResultPanel title="Gravação">
          {mode.includes("voice") ? (
            <audio src={preview} controls className="w-full" />
          ) : (
            <video src={preview} controls className="w-full rounded-md" />
          )}
          <Button
            type="button"
            className="mt-2"
            onClick={() =>
              fetch(preview)
                .then((r) => r.blob())
                .then((blob) => downloadBlob(`${mode}.webm`, blob))
            }
          >
            Baixar
          </Button>
        </ResultPanel>
      ) : null}
    </div>
  );
}
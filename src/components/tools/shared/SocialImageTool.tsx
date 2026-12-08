import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { DropZone } from "@/components/tools/DropZone";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadBlob } from "@/lib/client/download";
import { getPreset, SOCIAL_PRESETS } from "@/lib/social/platforms";

export function SocialImageTool({ presetSlug }: { presetSlug: string }) {
  const preset = getPreset(presetSlug);
  const width = preset?.width ?? 1080;
  const height = preset?.height ?? 1080;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [headline, setHeadline] = useState("Seu título");
  const [subtitle, setSubtitle] = useState("");
  const [bg, setBg] = useState("#1e293b");
  const [textColor, setTextColor] = useState("#f8fafc");
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    if (image) {
      const scale = Math.max(width / image.width, height / image.height);
      const w = image.width * scale;
      const h = image.height * scale;
      ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.fillRect(0, height * 0.55, width, height * 0.45);
    }
    ctx.fillStyle = textColor;
    ctx.font = `bold ${Math.floor(width / 15)}px sans-serif`;
    wrapText(ctx, headline, 48, height * 0.65, width - 96, Math.floor(width / 18));
    if (subtitle) {
      ctx.font = `${Math.floor(width / 28)}px sans-serif`;
      wrapText(ctx, subtitle, 48, height * 0.78, width - 96, Math.floor(width / 24));
    }
    setPreviewUrl(canvas.toDataURL("image/png"));
  }, [headline, subtitle, bg, textColor, image, width, height]);

  async function onFile(file: File) {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImage(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) {
        toast.error("Não foi possível exportar a imagem.");
        return;
      }
      downloadBlob(`${presetSlug || "social"}.png`, blob);
    }, "image/png");
  }

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground text-sm">
        Tamanho: {width}×{height}px{preset ? ` — ${preset.title}` : ""}. Tudo renderizado localmente.
      </p>
      <DropZone accept="image/*" onFiles={(files) => files[0] && void onFile(files[0])} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Título</Label>
          <Input value={headline} onChange={(e) => setHeadline(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Subtítulo</Label>
          <Textarea value={subtitle} onChange={(e) => setSubtitle(e.target.value)} rows={2} />
        </div>
        <div className="space-y-2">
          <Label>Cor de fundo</Label>
          <Input type="color" value={bg} onChange={(e) => setBg(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Cor do texto</Label>
          <Input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} />
        </div>
      </div>
      {!preset && presetSlug === "social-image-resizer" ? (
        <p className="text-muted-foreground text-sm">
          Presets:{" "}
          {SOCIAL_PRESETS.map((p) => p.title).join(", ")} — selecione uma ferramenta de formato específico no menu.
        </p>
      ) : null}
      <canvas ref={canvasRef} className="hidden" />
      {previewUrl ? (
        <ResultPanel title="Pré-visualização">
          <img src={previewUrl} alt="Prévia da arte social" className="max-h-[480px] w-full rounded-md object-contain" />
          <Button type="button" onClick={download}>
            Baixar PNG
          </Button>
        </ResultPanel>
      ) : null}
    </div>
  );
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  let line = "";
  let offsetY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, offsetY);
      line = word;
      offsetY += lineHeight;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, offsetY);
}
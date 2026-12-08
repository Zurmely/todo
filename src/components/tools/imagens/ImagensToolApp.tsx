import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { DropZone } from "@/components/tools/DropZone";
import { ResultPanel } from "@/components/tools/ResultPanel";
import {
  canvasToBlob,
  exportCanvas,
  extensionForMime,
  fileToCanvas,
  flipCanvas,
  outputName,
  readFileAsDataUrl,
  resizeCanvas,
  rotateCanvas,
  type ImageOutputFormat,
} from "@/lib/client/image";
import { downloadBlob } from "@/lib/client/download";
import { readAsArrayBuffer } from "@/lib/client/file";
import {
  simulateColorBlindness,
  type ColorBlindMode,
} from "@/lib/imagens/color-blindness";
import { applyEffect, applyVignette, removeNearColorBackground, type EffectId } from "@/lib/imagens/effects";
import { encodeGif } from "@/lib/imagens/gif-encode";
import { FORMAT_PAIR_OUTPUT } from "@/lib/imagens/format-pairs";
import { shiftHueOnImageData } from "@/lib/imagens/hue-shift";
import {
  canvasToJpegBytes,
  embedJpegInPdf,
} from "@/lib/imagens/images-to-pdf";
import { extractPalette, type PaletteColor } from "@/lib/imagens/palette";
import { stitchCanvases } from "@/lib/imagens/stitch";
import { pdfPagesToImages } from "@/lib/pdf/export-images";
import { imagensKinds } from "@/tools/imagens/kinds";
import { useI18n } from "@/lib/i18n/context";

type Props = { slug: string };

export function ImagensToolApp({ slug }: Props) {
  const meta = imagensKinds[slug];
  if (!meta) {
    return (
      <p className="text-muted-foreground text-sm">
        Ferramenta não configurada ({slug}).
      </p>
    );
  }

  return <Workspace slug={slug} kind={meta.kind} effect={meta.effect} />;
}

function Workspace({
  slug,
  kind,
  effect,
}: {
  slug: string;
  kind: string;
  effect?: string;
}) {
  const { messages } = useI18n();
  const [file, setFile] = React.useState<File | null>(null);
  const [preview, setPreview] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [quality, setQuality] = React.useState(78);
  const [format, setFormat] = React.useState<ImageOutputFormat>("image/jpeg");
  const [maxDim, setMaxDim] = React.useState("1920");
  const [width, setWidth] = React.useState("");
  const [height, setHeight] = React.useState("");
  const [rotateDeg, setRotateDeg] = React.useState("90");
  const [watermark, setWatermark] = React.useState("Ferramentas");
  const [padding, setPadding] = React.useState(48);
  const [bg, setBg] = React.useState("#0f172a");
  const [brightness, setBrightness] = React.useState(100);
  const [contrast, setContrast] = React.useState(100);
  const [saturation, setSaturation] = React.useState(100);
  const [effectAmount, setEffectAmount] = React.useState(40);
  const [placeholderW, setPlaceholderW] = React.useState("800");
  const [placeholderH, setPlaceholderH] = React.useState("600");
  const [placeholderText, setPlaceholderText] = React.useState("800 × 600");
  const [base64Out, setBase64Out] = React.useState("");
  const [dimensions, setDimensions] = React.useState<string>("");
  const [batchFiles, setBatchFiles] = React.useState<File[]>([]);
  const [file2, setFile2] = React.useState<File | null>(null);
  const [preview2, setPreview2] = React.useState<string | null>(null);
  const [palette, setPalette] = React.useState<PaletteColor[]>([]);
  const [cbMode, setCbMode] = React.useState<ColorBlindMode>("protanopia");
  const [hueDeg, setHueDeg] = React.useState(45);
  const [dpiPx, setDpiPx] = React.useState("1920");
  const [dpiIn, setDpiIn] = React.useState("6");
  const [gifDelay, setGifDelay] = React.useState(20);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [webcamOn, setWebcamOn] = React.useState(false);

  React.useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
  void readFileAsDataUrl(file).then(setPreview).catch(() => setPreview(null));
  }, [file]);

  const needsFile =
    kind !== "placeholder" &&
    kind !== "background" &&
    kind !== "noise-texture" &&
    kind !== "webcam";

  const needsSecondFile =
    kind === "combine" ||
    kind === "compare" ||
    slug.includes("stitch");

  const dropAccept =
    kind === "pdf-to-images"
      ? "application/pdf"
      : kind === "svg-to-png"
        ? "image/svg+xml,.svg"
        : "image/*";

  React.useEffect(() => {
    if (!file2) {
      setPreview2(null);
      return;
    }
    void readFileAsDataUrl(file2).then(setPreview2).catch(() => setPreview2(null));
  }, [file2]);

  React.useEffect(() => {
    if (!webcamOn || kind !== "webcam") return;
    let stream: MediaStream | null = null;
    void navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "user" } })
      .then((s) => {
        stream = s;
        if (videoRef.current) {
          videoRef.current.srcObject = s;
          void videoRef.current.play();
        }
      })
      .catch(() => toast.error("Não foi possível acessar a webcam."));
    return () => {
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [webcamOn, kind]);

  const onFiles = (files: File[]) => {
    if (
      kind.startsWith("batch-") ||
      kind === "gif-maker" ||
      kind === "contact-sheet"
    ) {
      setBatchFiles(files);
      if (files[0]) setFile(files[0]);
      return;
    }
    setFile(files[0] ?? null);
    if (files[0]) {
      void fileToCanvas(files[0]).then((c) => {
        setWidth(String(c.width));
        setHeight(String(c.height));
      });
    }
  };

  const runSingle = async (processor: (canvas: HTMLCanvasElement) => Promise<Blob> | Blob) => {
    if (!file) {
      toast.error(messages.tool.emptyInput);
      return;
    }
    setBusy(true);
    try {
      const canvas = await fileToCanvas(file);
      const blob = await processor(canvas);
      if (blob.size === 0) return;
      const name = file.name.replace(/\.[^.]+$/, "") || "imagem";
      const ext =
        blob.type === "application/pdf"
          ? "pdf"
          : blob.type.includes("jpeg")
            ? "jpg"
            : (blob.type.split("/")[1] ?? "png");
      downloadBlob(`${name}-${slug}.${ext}`, blob);
      toast.success(messages.tool.done);
    } catch {
      toast.error(messages.tool.error);
    } finally {
      setBusy(false);
    }
  };

  const processCanvas = async (): Promise<HTMLCanvasElement | null> => {
    if (!file) return null;
    let canvas = await fileToCanvas(file);
    const ctx = canvas.getContext("2d");
    if (ctx && (brightness !== 100 || contrast !== 100 || saturation !== 100)) {
      ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
      const filtered = document.createElement("canvas");
      filtered.width = canvas.width;
      filtered.height = canvas.height;
      const fctx = filtered.getContext("2d");
      fctx?.drawImage(canvas, 0, 0);
      canvas = filtered;
    }
    return canvas;
  };

  const downloadFromCanvas = async (
    canvas: HTMLCanvasElement,
    outFormat: ImageOutputFormat,
    q = quality / 100,
  ) => {
    const blob = await exportCanvas(canvas, {
      type: outFormat,
      quality: q,
      maxDimension: Number(maxDim) || undefined,
    });
    const fname = file ? outputName(file.name, outFormat) : `imagem.${extensionForMime(outFormat)}`;
    downloadBlob(fname, blob);
  };

  const handlePrimary = async () => {
    if (kind === "pdf-to-images") {
      if (!file) {
        toast.error(messages.tool.emptyInput);
        return;
      }
      setBusy(true);
      try {
        const buffer = await readAsArrayBuffer(file);
        const pages = await pdfPagesToImages(buffer, "png", 2);
        pages.forEach((blob, i) => {
          downloadBlob(`pagina-${i + 1}.png`, blob);
        });
        toast.success(messages.tool.done);
      } catch {
        toast.error(messages.tool.error);
      } finally {
        setBusy(false);
      }
      return;
    }

    if (kind === "webcam") {
      const video = videoRef.current;
      if (!video || video.videoWidth === 0) {
        toast.error("Ative a webcam e aguarde a pré-visualização.");
        return;
      }
      setBusy(true);
      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext("2d")?.drawImage(video, 0, 0);
        await downloadFromCanvas(canvas, "image/jpeg");
        toast.success(messages.tool.done);
      } catch {
        toast.error(messages.tool.error);
      } finally {
        setBusy(false);
      }
      return;
    }

    if (kind === "gif-maker") {
      const sources = batchFiles.length > 0 ? batchFiles : file ? [file] : [];
      if (sources.length < 2) {
        toast.error("Selecione pelo menos dois quadros (imagens).");
        return;
      }
      setBusy(true);
      try {
        const canvases = await Promise.all(sources.map((f) => fileToCanvas(f)));
        const w = Math.min(...canvases.map((c) => c.width));
        const h = Math.min(...canvases.map((c) => c.height));
        const frames = canvases.map((c) => {
          const sized = resizeCanvas(c, w, h);
          const ctx = sized.getContext("2d")!;
          const rgba = ctx.getImageData(0, 0, w, h).data;
          return { width: w, height: h, rgba, delayCs: gifDelay };
        });
        const gif = encodeGif(frames);
        downloadBlob("animacao.gif", gif);
        toast.success(messages.tool.done);
      } catch {
        toast.error(messages.tool.error);
      } finally {
        setBusy(false);
      }
      return;
    }

    if (kind === "dpi-calculator") {
      const px = Number(dpiPx) || 0;
      const inches = Number(dpiIn) || 0;
      if (px <= 0 || inches <= 0) {
        toast.error("Informe pixels e polegadas válidos.");
        return;
      }
      const dpi = Math.round(px / inches);
      const cm = inches * 2.54;
      setDimensions(`${dpi} DPI — ${px} px em ${inches}" (${cm.toFixed(2)} cm de largura)`);
      return;
    }

    if (kind === "placeholder" || kind === "background") {
      setBusy(true);
      try {
        const w = Number(placeholderW) || 800;
        const h = Number(placeholderH) || 600;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d")!;
        if (kind === "background") {
          const g = ctx.createLinearGradient(0, 0, w, h);
          g.addColorStop(0, "#6366f1");
          g.addColorStop(1, "#ec4899");
          ctx.fillStyle = g;
        } else {
          ctx.fillStyle = "#e2e8f0";
        }
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#475569";
        ctx.font = "24px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(placeholderText, w / 2, h / 2);
        await downloadFromCanvas(canvas, format);
        toast.success(messages.tool.done);
      } catch {
        toast.error(messages.tool.error);
      } finally {
        setBusy(false);
      }
      return;
    }

    if (kind === "noise-texture") {
      setBusy(true);
      try {
        const size = 256;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d")!;
        const img = ctx.createImageData(size, size);
        for (let i = 0; i < img.data.length; i += 4) {
          const v = Math.random() * 255;
          img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
          img.data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
        await downloadFromCanvas(canvas, "image/png");
        toast.success(messages.tool.done);
      } catch {
        toast.error(messages.tool.error);
      } finally {
        setBusy(false);
      }
      return;
    }

    if (kind === "palette") {
      if (!file) {
        toast.error(messages.tool.emptyInput);
        return;
      }
      const canvas = await fileToCanvas(file);
      const ctx = canvas.getContext("2d")!;
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setPalette(extractPalette(data));
      return;
    }

    if (kind === "compare") {
      if (!file || !file2) {
        toast.error("Envie duas imagens para comparar.");
        return;
      }
      return;
    }

    if (kind === "dimensions" || kind === "exif-viewer" || kind === "metadata") {
      if (!file) {
        toast.error(messages.tool.emptyInput);
        return;
      }
      const canvas = await fileToCanvas(file);
      setDimensions(`${canvas.width} × ${canvas.height} px — ${file.type || "tipo desconhecido"} — ${(file.size / 1024).toFixed(1)} KB`);
      if (kind !== "dimensions") {
        toast.success("Metadados limitados no navegador; dimensões e tipo MIME exibidos.");
      }
      return;
    }

    if (kind === "base64") {
      if (!file) {
        toast.error(messages.tool.emptyInput);
        return;
      }
      const data = await readFileAsDataUrl(file);
      setBase64Out(data);
      return;
    }

    if (kind === "viewer") {
      return;
    }

    if (kind.startsWith("batch-")) {
      if (batchFiles.length === 0) {
        toast.error(messages.tool.emptyInput);
        return;
      }
      setBusy(true);
      try {
        for (const f of batchFiles) {
          const canvas = await fileToCanvas(f);
          let out = canvas;
          if (kind === "batch-resize" && width && height) {
            out = resizeCanvas(canvas, Number(width), Number(height));
          } else if (kind === "batch-rotate") {
            out = rotateCanvas(canvas, Number(rotateDeg) || 90);
          } else if (kind === "batch-crop") {
            const size = Math.min(canvas.width, canvas.height, Number(width) || canvas.width);
            const x = Math.floor((canvas.width - size) / 2);
            const y = Math.floor((canvas.height - size) / 2);
            const c = document.createElement("canvas");
            c.width = size;
            c.height = size;
            c.getContext("2d")?.drawImage(canvas, x, y, size, size, 0, 0, size, size);
            out = c;
          } else if (kind === "batch-compress" || kind === "batch-convert") {
            // export below
          }
          const outFmt =
            kind === "batch-convert" || kind === "format-pair"
              ? format
              : format;
          const blob = await exportCanvas(out, {
            type: outFmt,
            quality: quality / 100,
            maxDimension: Number(maxDim) || undefined,
          });
          downloadBlob(outputName(f.name, outFmt), blob);
        }
        toast.success(messages.tool.done);
      } catch {
        toast.error(messages.tool.error);
      } finally {
        setBusy(false);
      }
      return;
    }

    await runSingle(async (canvas) => {
      let out = canvas;
      const targetFormat =
        kind === "format-pair"
          ? FORMAT_PAIR_OUTPUT[slug] ?? "image/png"
          : format;

      if (kind === "compress" || kind === "optimizer") {
        return exportCanvas(out, {
          type: format,
          quality: quality / 100,
          maxDimension: Number(maxDim) || undefined,
        });
      }
      if (kind === "convert") {
        return exportCanvas(out, { type: format, quality: quality / 100 });
      }
      if (kind === "format-pair") {
        return exportCanvas(out, { type: targetFormat, quality: quality / 100 });
      }
      if (kind === "resize") {
        const w = Number(width) || canvas.width;
        const h = Number(height) || canvas.height;
        out = resizeCanvas(canvas, w, h);
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "crop") {
        const w = Number(width) || canvas.width;
        const h = Number(height) || canvas.height;
        const size =
          slug === "circle-crop"
            ? Math.min(w || canvas.width, h || canvas.height, canvas.width, canvas.height)
            : Math.min(w, canvas.width);
        const cropW = slug === "circle-crop" ? size : Math.min(w, canvas.width);
        const cropH = slug === "circle-crop" ? size : Math.min(h, canvas.height);
        const x = Math.floor((canvas.width - cropW) / 2);
        const y = Math.floor((canvas.height - cropH) / 2);
        const c = document.createElement("canvas");
        c.width = cropW;
        c.height = cropH;
        const cctx = c.getContext("2d")!;
        if (slug === "circle-crop") {
          cctx.beginPath();
          cctx.arc(cropW / 2, cropH / 2, Math.min(cropW, cropH) / 2, 0, Math.PI * 2);
          cctx.clip();
        }
        cctx.drawImage(canvas, x, y, cropW, cropH, 0, 0, cropW, cropH);
        return canvasToBlob(c, { type: "image/png" });
      }
      if (kind === "rotate") {
        out = rotateCanvas(canvas, Number(rotateDeg) || 90);
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "flip") {
        out = flipCanvas(canvas, true, false);
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "color-blindness") {
        const ctx = out.getContext("2d")!;
        const data = ctx.getImageData(0, 0, out.width, out.height);
        simulateColorBlindness(data, cbMode);
        ctx.putImageData(data, 0, 0);
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "transform" && slug === "hue-shift") {
        const ctx = out.getContext("2d")!;
        const data = ctx.getImageData(0, 0, out.width, out.height);
        shiftHueOnImageData(data, hueDeg);
        ctx.putImageData(data, 0, 0);
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "contact-sheet") {
        const files = batchFiles.length ? batchFiles : file ? [file] : [];
        if (files.length === 0) return new Blob();
        const cols = Math.ceil(Math.sqrt(files.length));
        const thumbs = await Promise.all(files.map((f) => fileToCanvas(f)));
        const cell = 160;
        const rows = Math.ceil(files.length / cols);
        const sheet = document.createElement("canvas");
        sheet.width = cols * cell;
        sheet.height = rows * cell;
        const sctx = sheet.getContext("2d")!;
        sctx.fillStyle = "#f8fafc";
        sctx.fillRect(0, 0, sheet.width, sheet.height);
        thumbs.forEach((c, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const scale = Math.min(cell / c.width, cell / c.height);
          const tw = c.width * scale;
          const th = c.height * scale;
          sctx.drawImage(c, col * cell + (cell - tw) / 2, row * cell + (cell - th) / 2, tw, th);
        });
        return canvasToBlob(sheet, { type: "image/png" });
      }
      if (kind === "remove-metadata" || kind === "remove-metadata") {
        return exportCanvas(out, { type: format, quality: quality / 100 });
      }
      if (kind === "remove-bg") {
        const target =
          slug === "remove-white-background" ? ([255, 255, 255] as const) : ([0, 255, 0] as const);
        removeNearColorBackground(out, [...target], 60);
        return canvasToBlob(out, { type: "image/png" });
      }
      if (kind === "watermark") {
        const ctx = out.getContext("2d")!;
        ctx.font = "bold 32px system-ui,sans-serif";
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.translate(out.width / 2, out.height / 2);
        ctx.rotate(-Math.PI / 6);
        ctx.textAlign = "center";
        ctx.fillText(watermark, 0, 0);
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "border" || kind === "rounded") {
        const pad = kind === "border" ? 24 : 0;
        const framed = document.createElement("canvas");
        framed.width = out.width + pad * 2;
        framed.height = out.height + pad * 2;
        const fctx = framed.getContext("2d")!;
        fctx.fillStyle = "#ffffff";
        if (kind === "rounded") {
          const r = 24;
          fctx.beginPath();
          fctx.roundRect(0, 0, framed.width, framed.height, r);
          fctx.fill();
          fctx.clip();
        } else {
          fctx.fillRect(0, 0, framed.width, framed.height);
        }
        fctx.drawImage(out, pad, pad);
        return canvasToBlob(framed, { type: format, quality: quality / 100 });
      }
      if (kind === "screenshot-studio" || kind.startsWith("mockup-")) {
        const pad = padding;
        const framed = document.createElement("canvas");
        framed.width = out.width + pad * 2;
        framed.height = out.height + pad * 2;
        const fctx = framed.getContext("2d")!;
        fctx.fillStyle = bg;
        fctx.fillRect(0, 0, framed.width, framed.height);
        fctx.shadowColor = "rgba(0,0,0,0.35)";
        fctx.shadowBlur = 32;
        fctx.shadowOffsetY = 12;
        fctx.drawImage(out, pad, pad);
        return canvasToBlob(framed, { type: "image/png" });
      }
      if (kind === "photo-editor") {
        out = (await processCanvas()) ?? out;
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "images-to-pdf") {
        const jpeg = await canvasToJpegBytes(out);
        const pdf = embedJpegInPdf(out.width, out.height, jpeg, file?.name ?? "imagem");
        return new Blob([pdf.buffer as ArrayBuffer], { type: "application/pdf" });
      }
      if (kind === "split") {
        const cols = 2;
        const rows = 2;
        const tileW = Math.floor(out.width / cols);
        const tileH = Math.floor(out.height / rows);
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const tile = document.createElement("canvas");
            tile.width = tileW;
            tile.height = tileH;
            const tctx = tile.getContext("2d")!;
            tctx.drawImage(
              out,
              col * tileW,
              row * tileH,
              tileW,
              tileH,
              0,
              0,
              tileW,
              tileH,
            );
            const b = await canvasToBlob(tile, { type: "image/png" });
            downloadBlob(`parte-${row + 1}-${col + 1}.png`, b);
          }
        }
        return new Blob();
      }
      if (kind === "combine" || kind.includes("stitch")) {
        if (!file2) {
          toast.error("Envie a segunda imagem.");
          return new Blob();
        }
        const second = await fileToCanvas(file2);
        const direction = slug.includes("vertical") ? "vertical" : "horizontal";
        const stitched = stitchCanvases(out, second, direction);
        return canvasToBlob(stitched, { type: "image/png" });
      }
      if (kind === "effect" && effect) {
        const id = effect as EffectId;
        if (id === "vignette") {
          applyVignette(out, effectAmount / 100);
        } else {
          out = applyEffect(out, id, { amount: effectAmount, blockSize: effectAmount });
        }
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "filters-hub" || kind === "effects-hub" || kind === "transform") {
        out = (await processCanvas()) ?? out;
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "redact") {
        const ctx = out.getContext("2d")!;
        ctx.filter = `blur(${effectAmount / 4}px)`;
        ctx.drawImage(out, 0, 0);
        return canvasToBlob(out, { type: format, quality: quality / 100 });
      }
      if (kind === "ascii") {
        const ctx = out.getContext("2d")!;
        const { data } = ctx.getImageData(0, 0, out.width, out.height);
        const chars = "@%#*+=-:. ";
        let text = "";
        const step = 8;
        for (let y = 0; y < out.height; y += step) {
          for (let x = 0; x < out.width; x += step) {
            const i = (y * out.width + x) * 4;
            const gray = (data[i]! + data[i + 1]! + data[i + 2]!) / 3;
            const ch = chars[Math.floor((gray / 255) * (chars.length - 1))]!;
            text += ch;
          }
          text += "\n";
        }
        downloadBlob("imagem.txt", new Blob([text], { type: "text/plain" }));
        return new Blob();
      }
      if (kind === "ico") {
        const sizes =
          slug === "app-icon-generator"
            ? [16, 32, 48, 64, 128, 256]
            : slug === "favicon-generator"
              ? [16, 32, 48]
              : [64];
        for (const s of sizes) {
          const small = resizeCanvas(out, s, s);
          const b = await canvasToBlob(small, { type: "image/png" });
          downloadBlob(`icone-${s}.png`, b);
        }
        return new Blob();
      }
      return canvasToBlob(out, { type: format, quality: quality / 100 });
    });
  };

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground text-sm">{messages.tool.localNotice}</p>

      {kind === "webcam" ? (
        <Card>
          <CardContent className="space-y-4 pt-6">
            <video
              ref={videoRef}
              className="mx-auto max-h-80 rounded-md bg-muted"
              playsInline
              muted
            />
            {!webcamOn ? (
              <Button type="button" onClick={() => setWebcamOn(true)}>
                Ativar webcam
              </Button>
            ) : null}
          </CardContent>
        </Card>
      ) : null}

      {needsFile ? (
        <DropZone
          accept={dropAccept}
          multiple={
            kind.startsWith("batch-") ||
            kind === "gif-maker" ||
            kind === "contact-sheet"
          }
          onFiles={onFiles}
        />
      ) : null}

      {needsSecondFile ? (
        <DropZone
          accept="image/*"
          label="Segunda imagem"
          onFiles={(files) => setFile2(files[0] ?? null)}
        />
      ) : null}

      {preview || preview2 ? (
        <Card>
          <CardContent
            className={`grid gap-4 pt-6 ${kind === "compare" && preview2 ? "sm:grid-cols-2" : ""}`}
          >
            {preview ? (
              <img
                src={preview}
                alt="Pré-visualização"
                className="mx-auto max-h-80 rounded-md object-contain"
              />
            ) : null}
            {preview2 ? (
              <img
                src={preview2}
                alt="Segunda imagem"
                className="mx-auto max-h-80 rounded-md object-contain"
              />
            ) : null}
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Opções</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          {(kind === "compress" ||
            kind === "convert" ||
            kind === "optimizer" ||
            kind.startsWith("batch-") ||
            kind === "format-pair") && (
            <>
              <MotionField label="Formato de saída">
                <Select value={format} onValueChange={(v) => setFormat(v as ImageOutputFormat)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="image/jpeg">JPEG</SelectItem>
                    <SelectItem value="image/png">PNG</SelectItem>
                    <SelectItem value="image/webp">WebP</SelectItem>
                  </SelectContent>
                </Select>
              </MotionField>
              <MotionField label={`Qualidade (${quality})`}>
                <Slider
                  value={[quality]}
                  min={1}
                  max={100}
                  step={1}
                  onValueChange={([v]) => setQuality(v ?? quality)}
                />
              </MotionField>
              <MotionField label="Máx. lado (px)">
                <Select value={maxDim} onValueChange={setMaxDim}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Original</SelectItem>
                    <SelectItem value="800">800</SelectItem>
                    <SelectItem value="1280">1280</SelectItem>
                    <SelectItem value="1920">1920</SelectItem>
                    <SelectItem value="4096">4096</SelectItem>
                  </SelectContent>
                </Select>
              </MotionField>
            </>
          )}

          {(kind === "crop" || kind === "batch-crop") && (
            <>
              <MotionField label="Largura do recorte (px)">
                <Input value={width} onChange={(e) => setWidth(e.target.value)} inputMode="numeric" />
              </MotionField>
              <MotionField label="Altura do recorte (px)">
                <Input value={height} onChange={(e) => setHeight(e.target.value)} inputMode="numeric" />
              </MotionField>
            </>
          )}

          {kind === "format-pair" && (
            <MotionField label="Formato de saída">
              <p className="text-muted-foreground text-sm">
                {(FORMAT_PAIR_OUTPUT[slug] ?? "image/png").replace("image/", "").toUpperCase()}
              </p>
            </MotionField>
          )}

          {kind === "color-blindness" && (
            <MotionField label="Simulação">
              <Select value={cbMode} onValueChange={(v) => setCbMode(v as ColorBlindMode)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="protanopia">Protanopia</SelectItem>
                  <SelectItem value="deuteranopia">Deuteranopia</SelectItem>
                  <SelectItem value="tritanopia">Tritanopia</SelectItem>
                </SelectContent>
              </Select>
            </MotionField>
          )}

          {slug === "hue-shift" && (
            <MotionField label={`Rotação de matiz (${hueDeg}°)`}>
              <Slider
                value={[hueDeg]}
                min={-180}
                max={180}
                step={1}
                onValueChange={([v]) => setHueDeg(v ?? hueDeg)}
              />
            </MotionField>
          )}

          {kind === "dpi-calculator" && (
            <>
              <MotionField label="Pixels (largura)">
                <Input value={dpiPx} onChange={(e) => setDpiPx(e.target.value)} inputMode="numeric" />
              </MotionField>
              <MotionField label="Polegadas">
                <Input value={dpiIn} onChange={(e) => setDpiIn(e.target.value)} inputMode="decimal" />
              </MotionField>
            </>
          )}

          {kind === "gif-maker" && (
            <MotionField label={`Atraso entre quadros (${gifDelay} cs)`}>
              <Slider
                value={[gifDelay]}
                min={5}
                max={100}
                onValueChange={([v]) => setGifDelay(v ?? gifDelay)}
              />
            </MotionField>
          )}

          {(kind === "resize" || kind === "batch-resize") && (
            <>
              <MotionField label="Largura (px)">
                <Input value={width} onChange={(e) => setWidth(e.target.value)} inputMode="numeric" />
              </MotionField>
              <MotionField label="Altura (px)">
                <Input value={height} onChange={(e) => setHeight(e.target.value)} inputMode="numeric" />
              </MotionField>
            </>
          )}

          {(kind === "rotate" || kind === "batch-rotate") && (
            <MotionField label="Graus">
              <Input value={rotateDeg} onChange={(e) => setRotateDeg(e.target.value)} inputMode="numeric" />
            </MotionField>
          )}

          {(kind === "watermark" || kind === "add-text-to-image") && (
            <MotionField label="Texto">
              <Input value={watermark} onChange={(e) => setWatermark(e.target.value)} />
            </MotionField>
          )}

          {(kind === "screenshot-studio" || kind.startsWith("mockup-")) && (
            <>
              <MotionField label="Margem (px)">
                <Slider value={[padding]} min={8} max={120} onValueChange={([v]) => setPadding(v ?? padding)} />
              </MotionField>
              <MotionField label="Fundo">
                <Input type="color" value={bg} onChange={(e) => setBg(e.target.value)} />
              </MotionField>
            </>
          )}

          {(kind === "photo-editor" || kind === "filters-hub" || kind === "effects-hub") && (
            <Tabs defaultValue="ajustes" className="col-span-full">
              <TabsList>
                <TabsTrigger value="ajustes">Ajustes</TabsTrigger>
                <TabsTrigger value="exportar">Exportar</TabsTrigger>
              </TabsList>
              <TabsContent value="ajustes" className="grid gap-4 sm:grid-cols-3">
                <MotionField label={`Brilho (${brightness}%)`}>
                  <Slider value={[brightness]} min={0} max={200} onValueChange={([v]) => setBrightness(v ?? 100)} />
                </MotionField>
                <MotionField label={`Contraste (${contrast}%)`}>
                  <Slider value={[contrast]} min={0} max={200} onValueChange={([v]) => setContrast(v ?? 100)} />
                </MotionField>
                <MotionField label={`Saturação (${saturation}%)`}>
                  <Slider value={[saturation]} min={0} max={200} onValueChange={([v]) => setSaturation(v ?? 100)} />
                </MotionField>
              </TabsContent>
              <TabsContent value="exportar">
                <MotionField label="Formato">
                  <Select value={format} onValueChange={(v) => setFormat(v as ImageOutputFormat)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="image/jpeg">JPEG</SelectItem>
                      <SelectItem value="image/png">PNG</SelectItem>
                      <SelectItem value="image/webp">WebP</SelectItem>
                    </SelectContent>
                  </Select>
                </MotionField>
              </TabsContent>
            </Tabs>
          )}

          {kind === "effect" && (
            <MotionField label={`Intensidade (${effectAmount})`}>
              <Slider
                value={[effectAmount]}
                min={1}
                max={100}
                onValueChange={([v]) => setEffectAmount(v ?? effectAmount)}
              />
            </MotionField>
          )}

          {(kind === "placeholder" || kind === "background") && (
            <>
              <MotionField label="Largura">
                <Input value={placeholderW} onChange={(e) => setPlaceholderW(e.target.value)} />
              </MotionField>
              <MotionField label="Altura">
                <Input value={placeholderH} onChange={(e) => setPlaceholderH(e.target.value)} />
              </MotionField>
              <MotionField label="Texto">
                <Input value={placeholderText} onChange={(e) => setPlaceholderText(e.target.value)} />
              </MotionField>
            </>
          )}
        </CardContent>
      </Card>

      {base64Out ? (
        <ResultPanel title="Base64">
          <Textarea readOnly value={base64Out} rows={6} className="font-mono text-xs" />
        </ResultPanel>
      ) : null}

      {dimensions ? (
        <ResultPanel title="Informações">
          <p className="text-sm">{dimensions}</p>
        </ResultPanel>
      ) : null}

      {palette.length > 0 ? (
        <ResultPanel title="Paleta">
          <div className="flex flex-wrap gap-2">
            {palette.map((c) => (
              <div key={c.hex} className="flex items-center gap-2 text-sm">
                <span
                  className="inline-block size-8 rounded border"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="font-mono">{c.hex}</span>
                <span className="text-muted-foreground">
                  {Math.round(c.weight * 100)}%
                </span>
              </div>
            ))}
          </div>
        </ResultPanel>
      ) : null}

      <Button type="button" disabled={busy} onClick={() => void handlePrimary()}>
        {busy
          ? "Processando…"
          : kind === "viewer" || kind === "compare"
            ? "Atualizar"
            : kind === "webcam"
              ? "Capturar foto"
              : kind === "palette" || kind === "dpi-calculator"
                ? "Calcular"
                : "Gerar download"}
      </Button>
    </div>
  );
}

function MotionField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
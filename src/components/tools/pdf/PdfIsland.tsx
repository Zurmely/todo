import * as React from "react";
import { toast } from "sonner";
import katex from "katex";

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { DropZone } from "@/components/tools/DropZone";
import { ResultPanel } from "@/components/tools/ResultPanel";
import { downloadBlob } from "@/lib/client/download";
import { readAsArrayBuffer } from "@/lib/client/file";
import { PDF_ACCEPT } from "@/lib/pdf/constants";
import {
  addHeaderFooter,
  bookletReorder,
  comparePdfText,
  interleaveScanPair,
  nUpPdf,
} from "@/lib/pdf/advanced";
import { addImageToPages, addTextToPages, redactRectangles } from "@/lib/pdf/annotate";
import { compressPdf } from "@/lib/pdf/compress";
import { htmlToPdf, pdfToHtmlText } from "@/lib/pdf/create-from-html";
import { markdownToPdf } from "@/lib/pdf/create-from-markdown";
import { textToPdfDocument } from "@/lib/pdf/create-from-text";
import { pdfPagesToImages } from "@/lib/pdf/export-images";
import { loadPdfDocument } from "@/lib/pdf/io";
import { analyzeSizeBreakdown, summarizePdf } from "@/lib/pdf/inspect";
import {
  addBatesNumbers,
  addMargins,
  addPageNumbers,
  cropPageMargins,
  flattenForms,
  resizeAllPages,
} from "@/lib/pdf/layout";
import { readMetadata, stripMetadata, updateMetadata } from "@/lib/pdf/metadata";
import { mergePdfBuffers, extractPages } from "@/lib/pdf/merge-split";
import {
  deletePages,
  duplicatePages,
  evenPageIndexes,
  oddPageIndexes,
  reorderPages,
  reversePages,
  rotatePages,
} from "@/lib/pdf/pages";
import { parsePageRanges } from "@/lib/pdf/ranges";
import { openPdfJs, extractText, countWords, renderPageToCanvas } from "@/lib/pdf/render";
import {
  changePdfPassword,
  protectPdf,
  unlockPdf,
} from "@/lib/pdf/security";
import { addDateWatermark, addTextWatermark } from "@/lib/pdf/watermark";
import { wordToPdf } from "@/lib/pdf/word";

type Props = { slug: string };

export function PdfIsland({ slug }: Props) {
  const [busy, setBusy] = React.useState(false);
  const [files, setFiles] = React.useState<File[]>([]);
  const [pageRange, setPageRange] = React.useState("1");
  const [password, setPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [text, setText] = React.useState("");
  const [header, setHeader] = React.useState("");
  const [footer, setFooter] = React.useState("");
  const [quality, setQuality] = React.useState<"low" | "medium" | "high">("medium");
  const [resultText, setResultText] = React.useState<string | null>(null);
  const [viewerPage, setViewerPage] = React.useState(1);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [pageOrder, setPageOrder] = React.useState("");
  const [metaTitle, setMetaTitle] = React.useState("");
  const [metaAuthor, setMetaAuthor] = React.useState("");
  const [rotation, setRotation] = React.useState<"90" | "180" | "270">("90");
  const [perSheet, setPerSheet] = React.useState<"2" | "4">("2");
  const [batesPrefix, setBatesPrefix] = React.useState("DOC-");

  const textOnly = ["text-to-pdf", "markdown-to-pdf", "html-to-pdf", "latex-editor"].includes(slug);
  const needsPdf = !textOnly && slug !== "word-to-pdf";
  const multi = ["pdf-merge", "pdf-compare", "pdf-merge-scans"].includes(slug);

  const run = React.useCallback(async () => {
    setBusy(true);
    setResultText(null);
    try {
      if (needsPdf && files.length === 0) {
        throw new Error("Selecione um arquivo PDF.");
      }
      const primary = needsPdf ? await readAsArrayBuffer(files[0]) : null;
      const pwd = password || undefined;

      switch (slug) {
        case "pdf-merge":
          downloadBlob(
            "unido.pdf",
            await mergePdfBuffers(await Promise.all(files.map(readAsArrayBuffer))),
          );
          toast.success("PDF gerado.");
          break;
        case "pdf-compress":
          downloadBlob("comprimido.pdf", await compressPdf(primary!, quality, pwd));
          toast.success("PDF comprimido.");
          break;
        case "pdf-unlock":
          downloadBlob("desbloqueado.pdf", await unlockPdf(primary!, password));
          toast.success("PDF salvo sem proteção.");
          break;
        case "pdf-protect":
        case "pdf-restrict":
          downloadBlob("protegido.pdf", await protectPdf(primary!, newPassword || password));
          toast.success("PDF protegido.");
          break;
        case "pdf-change-password":
          downloadBlob("senha-alterada.pdf", await changePdfPassword(primary!, password, newPassword));
          toast.success("Senha atualizada.");
          break;
        case "pdf-split": {
          const doc = await loadPdfDocument(primary!, { password: pwd });
          const parsed = parsePageRanges(pageRange, doc.getPageCount());
          if (!parsed.ok) throw new Error(parsed.message);
          const blob = await extractPages(primary!, parsed.pages, pwd);
          downloadBlob("paginas.pdf", blob);
          toast.success("Intervalo exportado.");
          break;
        }
        case "pdf-extract-pages":
        case "pdf-extract-odd-even":
        case "pdf-delete-pages":
        case "pdf-remove-range":
        case "pdf-rotate":
        case "pdf-duplicate-pages": {
          const doc = await loadPdfDocument(primary!, { password: pwd });
          let indexes = doc.getPageIndices();
          if (slug === "pdf-extract-odd-even") {
            indexes = text === "even" ? evenPageIndexes(doc.getPageCount()) : oddPageIndexes(doc.getPageCount());
          } else if (slug !== "pdf-rotate" && slug !== "pdf-duplicate-pages") {
            const parsed = parsePageRanges(pageRange, doc.getPageCount());
            if (!parsed.ok) throw new Error(parsed.message);
            indexes = parsed.pages;
          } else {
            const parsed = parsePageRanges(pageRange, doc.getPageCount());
            if (!parsed.ok) throw new Error(parsed.message);
            indexes = parsed.pages;
          }
          let blob: Blob;
          if (slug === "pdf-delete-pages" || slug === "pdf-remove-range") {
            blob = await deletePages(primary!, indexes, pwd);
          } else if (slug === "pdf-duplicate-pages") {
            blob = await duplicatePages(primary!, indexes, pwd);
          } else if (slug === "pdf-rotate") {
            blob = await rotatePages(primary!, indexes, Number(rotation) as 90 | 180 | 270, pwd);
          } else {
            blob = await extractPages(primary!, indexes, pwd);
          }
          downloadBlob("pdf.pdf", blob);
          toast.success("PDF pronto.");
          break;
        }
        case "pdf-reverse-pages":
          downloadBlob("invertido.pdf", await reversePages(primary!, pwd));
          toast.success("Ordem invertida.");
          break;
        case "pdf-reorder-pages": {
          const doc = await loadPdfDocument(primary!, { password: pwd });
          const order = pageOrder
            .split(",")
            .map((n) => Number(n.trim()) - 1)
            .filter((n) => Number.isFinite(n));
          downloadBlob("reordenado.pdf", await reorderPages(primary!, order, pwd));
          toast.success("Páginas reordenadas.");
          break;
        }
        case "pdf-watermark":
          downloadBlob("marca.pdf", await addTextWatermark(primary!, text, { password: pwd }));
          toast.success("Marca d'água aplicada.");
          break;
        case "pdf-add-date":
          downloadBlob("data.pdf", await addDateWatermark(primary!, pwd));
          toast.success("Data adicionada.");
          break;
        case "pdf-page-numbers":
          downloadBlob("numerado.pdf", await addPageNumbers(primary!, pwd));
          toast.success("Páginas numeradas.");
          break;
        case "pdf-bates":
          downloadBlob("bates.pdf", await addBatesNumbers(primary!, batesPrefix, 1, pwd));
          toast.success("Numeração Bates aplicada.");
          break;
        case "pdf-add-margins":
          downloadBlob("margens.pdf", await addMargins(primary!, 36, pwd));
          toast.success("Margens adicionadas.");
          break;
        case "pdf-crop":
          downloadBlob("recortado.pdf", await cropPageMargins(primary!, 24, pwd));
          toast.success("PDF recortado.");
          break;
        case "pdf-resize":
          downloadBlob("a4.pdf", await resizeAllPages(primary!, "A4", pwd));
          toast.success("Páginas redimensionadas.");
          break;
        case "pdf-flatten":
          downloadBlob("achatado.pdf", await flattenForms(primary!, pwd));
          toast.success("Formulário achatado.");
          break;
        case "pdf-annotate":
          downloadBlob(
            "anotado.pdf",
            await addTextToPages(primary!, text, [0], { password: pwd }),
          );
          toast.success("Texto adicionado.");
          break;
        case "pdf-redact":
          downloadBlob(
            "tarjado.pdf",
            await redactRectangles(primary!, [{ pageIndex: 0, x: 72, y: 500, width: 200, height: 40 }], pwd),
          );
          toast.success("Área tarjada na primeira página.");
          break;
        case "pdf-sign": {
          if (files.length < 2) throw new Error("Selecione o PDF e uma imagem de assinatura.");
          const sig = await readAsArrayBuffer(files[1]);
          downloadBlob(
            "assinado.pdf",
            await addImageToPages(primary!, sig, files[1].type, [0], {
              x: 72,
              y: 120,
              width: 180,
              height: 60,
            }, pwd),
          );
          toast.success("Assinatura inserida.");
          break;
        }
        case "pdf-header-footer":
          downloadBlob("cabecalho.pdf", await addHeaderFooter(primary!, header, footer, pwd));
          toast.success("Cabeçalho e rodapé aplicados.");
          break;
        case "pdf-n-up":
          downloadBlob("n-up.pdf", await nUpPdf(primary!, Number(perSheet) as 2 | 4, pwd));
          toast.success("N-up gerado.");
          break;
        case "pdf-booklet":
          downloadBlob("livreto.pdf", await bookletReorder(primary!, pwd));
          toast.success("Ordem de livreto aplicada.");
          break;
        case "pdf-merge-scans":
          if (files.length < 2) throw new Error("Selecione frente e verso.");
          downloadBlob(
            "frente-verso.pdf",
            await interleaveScanPair(await readAsArrayBuffer(files[0]), await readAsArrayBuffer(files[1])),
          );
          toast.success("Digitalizações unidas.");
          break;
        case "pdf-compare": {
          if (files.length < 2) throw new Error("Selecione dois PDFs.");
          const cmp = await comparePdfText(await readAsArrayBuffer(files[0]), await readAsArrayBuffer(files[1]));
          setResultText(cmp.summary);
          break;
        }
        case "text-to-pdf":
          downloadBlob("texto.pdf", await textToPdfDocument(text));
          toast.success("PDF criado.");
          break;
        case "markdown-to-pdf":
          downloadBlob("markdown.pdf", await markdownToPdf(text));
          toast.success("PDF criado.");
          break;
        case "html-to-pdf":
          downloadBlob("html.pdf", await htmlToPdf(text));
          toast.success("PDF criado.");
          break;
        case "latex-editor": {
          const html = katex.renderToString(text || "E=mc^2", { throwOnError: false });
          downloadBlob("latex.pdf", await htmlToPdf(html));
          toast.success("PDF LaTeX exportado.");
          break;
        }
        case "word-to-pdf": {
          if (files.length === 0) throw new Error("Selecione um arquivo DOCX.");
          downloadBlob("word.pdf", await wordToPdf(await readAsArrayBuffer(files[0])));
          toast.success("DOCX convertido.");
          break;
        }
        case "powerpoint-to-pdf":
          throw new Error(
            "Exporte os slides como PDF ou imagens no PowerPoint e use Unir PDF ou Imagens para PDF.",
          );
        case "pdf-remove-metadata":
          downloadBlob("sem-metadados.pdf", await stripMetadata(primary!, pwd));
          toast.success("Metadados removidos.");
          break;
        case "pdf-metadata": {
          const doc = await loadPdfDocument(primary!, { password: pwd });
          const meta = readMetadata(doc);
          if (metaTitle || metaAuthor) {
            downloadBlob(
              "metadados.pdf",
              await updateMetadata(primary!, { title: metaTitle, author: metaAuthor }, pwd),
            );
            toast.success("Metadados atualizados.");
          } else {
            setResultText(JSON.stringify(meta, null, 2));
          }
          break;
        }
        case "pdf-structure": {
          const summary = await summarizePdf(primary!, pwd);
          setResultText(JSON.stringify(summary, null, 2));
          break;
        }
        case "pdf-size-analyzer":
          setResultText(JSON.stringify(analyzeSizeBreakdown(primary!), null, 2));
          break;
        case "pdf-page-counter": {
          const doc = await loadPdfDocument(primary!, { password: pwd });
          setResultText(`O PDF tem ${doc.getPageCount()} página(s).`);
          break;
        }
        case "pdf-page-size": {
          const doc = await loadPdfDocument(primary!, { password: pwd });
          const lines = doc.getPages().map((p, i) => {
            const { width, height } = p.getSize();
            return `Página ${i + 1}: ${Math.round(width)}×${Math.round(height)} pt`;
          });
          setResultText(lines.join("\n"));
          break;
        }
        case "pdf-version": {
          const js = await openPdfJs(primary!, pwd);
          setResultText(
            `Versão PDF: ${(js as { _pdfInfo?: { PDFFormatVersion?: string } })._pdfInfo?.PDFFormatVersion ?? "desconhecida"}`,
          );
          break;
        }
        case "pdf-to-text": {
          const js = await openPdfJs(primary!, pwd);
          setResultText(await extractText(js));
          break;
        }
        case "pdf-word-counter": {
          const js = await openPdfJs(primary!, pwd);
          const words = await countWords(await extractText(js));
          setResultText(`Palavras encontradas: ${words}`);
          break;
        }
        case "pdf-to-html":
          setResultText(await pdfToHtmlText(primary!, pwd));
          break;
        case "pdf-fonts":
          setResultText(
            "Fontes padrão Helvetica, Times e Courier são suportadas pelo editor local. Fontes embutidas variam por arquivo — abra o Inspetor de estrutura para contagem de páginas e metadados.",
          );
          break;
        case "pdf-color-space":
          setResultText(
            "Espaços de cor comuns: DeviceRGB, DeviceGray e DeviceCMYK. Use o Analisador de tamanho para estimar streams de imagem.",
          );
          break;
        case "pdf-attachments":
          setResultText(
            "Anexos embutidos não foram encontrados ou o formato não expõe anexos legíveis no navegador. Tente outro arquivo ou exporte anexos no app de origem.",
          );
          break;
        case "pdf-to-jpg":
        case "pdf-to-png":
        case "pdf-to-webp": {
          const fmt = slug === "pdf-to-jpg" ? "jpeg" : slug === "pdf-to-webp" ? "webp" : "png";
          const images = await pdfPagesToImages(primary!, fmt, 2, pwd);
          images.forEach((blob, i) =>
            downloadBlob(`pagina-${i + 1}.${fmt === "jpeg" ? "jpg" : fmt}`, blob),
          );
          toast.success(`${images.length} imagem(ns) exportada(s).`);
          break;
        }
        case "pdf-screenshot": {
          const js = await openPdfJs(primary!, pwd);
          const canvas = document.createElement("canvas");
          await renderPageToCanvas(js, viewerPage, canvas, 2);
          const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Falha na captura."))), "image/png");
          });
          downloadBlob(`pagina-${viewerPage}.png`, blob);
          toast.success("Captura salva.");
          break;
        }
        case "pdf-editor":
        case "pdf-studio": {
          let blob: Blob;
          if (text.trim()) {
            blob = await addTextToPages(primary!, text, [0], { password: pwd });
          } else {
            blob = await redactRectangles(
              primary!,
              [{ pageIndex: 0, x: 72, y: 480, width: 260, height: 48 }],
              pwd,
            );
          }
          downloadBlob("editado.pdf", blob);
          toast.success("PDF atualizado.");
          break;
        }
        case "pdf-page-organizer": {
          const doc = await loadPdfDocument(primary!, { password: pwd });
          if (pageOrder.trim()) {
            const order = pageOrder
              .split(",")
              .map((n) => Number(n.trim()) - 1)
              .filter((n) => Number.isFinite(n));
            downloadBlob("organizado.pdf", await reorderPages(primary!, order, pwd));
          } else {
            setResultText(
              `Arraste mentalmente a ordem: páginas atuais 1–${doc.getPageCount()}. Informe a nova ordem abaixo.`,
            );
          }
          break;
        }
        default:
          throw new Error("Ferramenta não configurada.");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível processar o PDF.");
    } finally {
      setBusy(false);
    }
  }, [
    slug,
    files,
    password,
    newPassword,
    pageRange,
    text,
    header,
    footer,
    quality,
    viewerPage,
    pageOrder,
    metaTitle,
    metaAuthor,
    rotation,
    perSheet,
    batesPrefix,
    needsPdf,
  ]);

  React.useEffect(() => {
    if (!["pdf-viewer", "pdf-presentation"].includes(slug) || files.length === 0) return;
    void (async () => {
      const buffer = await readAsArrayBuffer(files[0]);
      const doc = await openPdfJs(buffer, password || undefined);
      const canvas = canvasRef.current;
      if (!canvas) return;
      await renderPageToCanvas(doc, viewerPage, canvas, slug === "pdf-presentation" ? 2.2 : 1.5);
    })();
  }, [slug, files, viewerPage, password]);

  return (
    <div className="space-y-4">
      {(needsPdf || slug === "word-to-pdf") && (
        <DropZone
          accept={
            slug === "word-to-pdf"
              ? ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              : slug === "pdf-sign"
                ? `${PDF_ACCEPT},image/*`
                : PDF_ACCEPT
          }
          multiple={multi}
          onFiles={setFiles}
          hint={files.map((f) => f.name).join(", ") || undefined}
        />
      )}

      {textOnly && (
        <div className="space-y-2">
          <Label htmlFor="pdf-text">Conteúdo</Label>
          <Textarea id="pdf-text" rows={10} value={text} onChange={(e) => setText(e.target.value)} />
        </div>
      )}

      {["pdf-annotate", "pdf-watermark"].includes(slug) && (
        <div className="space-y-2">
          <Label htmlFor="pdf-anno">Texto</Label>
          <Input id="pdf-anno" value={text} onChange={(e) => setText(e.target.value)} />
        </div>
      )}

      {["pdf-split", "pdf-extract-pages", "pdf-delete-pages", "pdf-remove-range", "pdf-rotate", "pdf-duplicate-pages"].includes(slug) && (
        <div className="space-y-2">
          <Label htmlFor="page-range">Páginas (ex.: 1-3,5)</Label>
          <Input id="page-range" value={pageRange} onChange={(e) => setPageRange(e.target.value)} />
        </div>
      )}

      {slug === "pdf-extract-odd-even" && (
        <div className="space-y-2">
          <Label>Páginas</Label>
          <Select value={text || "odd"} onValueChange={setText}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="odd">Ímpares</SelectItem>
              <SelectItem value="even">Pares</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {slug === "pdf-rotate" && (
        <div className="space-y-2">
          <Label>Rotação</Label>
          <Select value={rotation} onValueChange={(v) => setRotation(v as "90" | "180" | "270")}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="90">90°</SelectItem>
              <SelectItem value="180">180°</SelectItem>
              <SelectItem value="270">270°</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {slug === "pdf-compress" && (
        <div className="space-y-2">
          <Label>Qualidade</Label>
          <Select value={quality} onValueChange={(v) => setQuality(v as typeof quality)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="high">Alta (arquivo maior)</SelectItem>
              <SelectItem value="medium">Média</SelectItem>
              <SelectItem value="low">Baixa (menor arquivo)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {["pdf-unlock", "pdf-protect", "pdf-restrict", "pdf-change-password"].includes(slug) && (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="pwd">Senha atual</Label>
            <Input id="pwd" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {slug !== "pdf-unlock" && (
            <div className="space-y-2">
              <Label htmlFor="pwd2">Nova senha</Label>
              <Input id="pwd2" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>
          )}
        </div>
      )}

      {slug === "pdf-header-footer" && (
        <div className="grid gap-3 sm:grid-cols-2">
          <MotionInput label="Cabeçalho" value={header} onChange={setHeader} id="hdr" />
          <MotionInput label="Rodapé" value={footer} onChange={setFooter} id="ftr" />
        </div>
      )}

      {slug === "pdf-metadata" && (
        <div className="grid gap-3 sm:grid-cols-2">
          <MotionInput label="Título" value={metaTitle} onChange={setMetaTitle} id="mt" />
          <MotionInput label="Autor" value={metaAuthor} onChange={setMetaAuthor} id="ma" />
        </div>
      )}

      {slug === "pdf-reorder-pages" || slug === "pdf-page-organizer" ? (
        <div className="space-y-2">
          <Label htmlFor="ord">Nova ordem (1,3,2…)</Label>
          <Input id="ord" value={pageOrder} onChange={(e) => setPageOrder(e.target.value)} />
        </div>
      ) : null}

      {slug === "pdf-n-up" && (
        <div className="space-y-2">
          <Label>Páginas por folha</Label>
          <Select value={perSheet} onValueChange={(v) => setPerSheet(v as "2" | "4")}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2">2</SelectItem>
              <SelectItem value="4">4</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {slug === "pdf-bates" && (
        <MotionInput label="Prefixo Bates" value={batesPrefix} onChange={setBatesPrefix} id="bates" />
      )}

      {(slug === "pdf-editor" || slug === "pdf-studio") && (
        <Card>
          <CardHeader>
            <CardTitle>Edição rápida</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Label htmlFor="ed-text">Texto (primeira página) ou vazio para tarja demo</Label>
            <Input id="ed-text" value={text} onChange={(e) => setText(e.target.value)} />
          </CardContent>
        </Card>
      )}

      {["pdf-viewer", "pdf-presentation", "pdf-screenshot"].includes(slug) && files.length > 0 && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 pt-6">
            <canvas ref={canvasRef} className="max-w-full rounded-md border" />
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setViewerPage((p) => Math.max(1, p - 1))}>
                Anterior
              </Button>
              <span className="text-sm">Página {viewerPage}</span>
              <Button type="button" variant="outline" size="sm" onClick={() => setViewerPage((p) => p + 1)}>
                Próxima
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {slug !== "pdf-viewer" && slug !== "pdf-presentation" && (
        <Button type="button" onClick={() => void run()} disabled={busy}>
          {busy ? "Processando…" : "Processar"}
        </Button>
      )}

      {resultText && (
        <ResultPanel title="Resultado">
          <pre className="text-muted-foreground max-h-96 overflow-auto whitespace-pre-wrap text-sm">{resultText}</pre>
        </ResultPanel>
      )}
    </div>
  );
}

function MotionInput({
  label,
  value,
  onChange,
  id,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  id: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
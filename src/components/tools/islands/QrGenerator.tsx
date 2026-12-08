import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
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
import { downloadBlob } from "@/lib/client/download";
import {
  renderQrDataUrl,
  vcardQrPayload,
  wifiQrPayload,
  type QrFormat,
} from "@/lib/utilidades/qr";

function QrPreview({ payload }: { payload: string }) {
  const [dataUrl, setDataUrl] = useState("");
  const [format, setFormat] = useState<QrFormat>("png");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const url = await renderQrDataUrl(format, { text: payload });
        if (!cancelled) setDataUrl(url);
      } catch (e) {
        if (!cancelled) {
          setDataUrl("");
          toast.error(e instanceof Error ? e.message : "Não foi possível gerar o QR Code.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [payload, format]);

  const download = useCallback(async () => {
    if (!dataUrl || !payload.trim()) return;
    if (format === "svg") {
      const res = await fetch(dataUrl);
      const svg = await res.text();
      downloadBlob("qr-code.svg", new Blob([svg], { type: "image/svg+xml" }));
      return;
    }
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    downloadBlob("qr-code.png", blob);
  }, [dataUrl, format, payload]);

  return (
    <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-end">
      <div className="space-y-2">
        <Label htmlFor="qr-format">Formato</Label>
        <Select value={format} onValueChange={(v) => setFormat(v as QrFormat)}>
          <SelectTrigger id="qr-format" className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="png">PNG</SelectItem>
            <SelectItem value="svg">SVG</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {dataUrl ? (
        <div className="space-y-3">
          <img src={dataUrl} alt="QR Code gerado" className="border bg-white p-2" width={280} height={280} />
          <Button type="button" variant="secondary" onClick={download}>
            Baixar
          </Button>
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">Preencha os campos para gerar o código.</p>
      )}
    </div>
  );
}

export default function QrGenerator() {
  const [text, setText] = useState("https://");
  const [ssid, setSsid] = useState("");
  const [wifiPass, setWifiPass] = useState("");
  const [wifiEnc, setWifiEnc] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const wifiPayload = wifiQrPayload(ssid, wifiPass, wifiEnc);
  const vcardPayload = vcardQrPayload({ fullName: name, phone, email });

  return (
    <Tabs defaultValue="text">
      <TabsList className="flex flex-wrap">
        <TabsTrigger value="text">Texto / link</TabsTrigger>
        <TabsTrigger value="wifi">Wi-Fi</TabsTrigger>
        <TabsTrigger value="vcard">Contato (vCard)</TabsTrigger>
      </TabsList>
      <TabsContent value="text" className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="qr-text">Conteúdo</Label>
          <Textarea id="qr-text" value={text} onChange={(e) => setText(e.target.value)} className="min-h-24" />
        </div>
        <QrPreview payload={text} />
      </TabsContent>
      <TabsContent value="wifi" className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="ssid">Nome da rede (SSID)</Label>
            <Input id="ssid" value={ssid} onChange={(e) => setSsid(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="wifi-pass">Senha</Label>
            <Input id="wifi-pass" type="password" value={wifiPass} onChange={(e) => setWifiPass(e.target.value)} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="wifi-enc">Criptografia</Label>
            <Select value={wifiEnc} onValueChange={(v) => setWifiEnc(v as typeof wifiEnc)}>
              <SelectTrigger id="wifi-enc">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="WPA">WPA/WPA2</SelectItem>
                <SelectItem value="WEP">WEP</SelectItem>
                <SelectItem value="nopass">Aberta</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <QrPreview payload={wifiPayload} />
      </TabsContent>
      <TabsContent value="vcard" className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="vc-name">Nome completo</Label>
            <Input id="vc-name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vc-phone">Telefone</Label>
            <Input id="vc-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vc-email">E-mail</Label>
            <Input id="vc-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
        <QrPreview payload={vcardPayload} />
      </TabsContent>
    </Tabs>
  );
}
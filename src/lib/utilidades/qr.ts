import QRCode from "qrcode";

export type QrFormat = "png" | "svg";

export type QrOptions = {
  text: string;
  errorCorrectionLevel?: "L" | "M" | "Q" | "H";
  margin?: number;
  width?: number;
  dark?: string;
  light?: string;
};

export async function renderQrDataUrl(
  format: QrFormat,
  options: QrOptions,
): Promise<string> {
  const payload = options.text.trim();
  if (!payload) {
    throw new Error("Informe o texto ou link para gerar o QR Code.");
  }
  const renderOpts = {
    errorCorrectionLevel: options.errorCorrectionLevel ?? "M",
    margin: options.margin ?? 2,
    width: options.width ?? 280,
    color: {
      dark: options.dark ?? "#000000",
      light: options.light ?? "#ffffff",
    },
  };
  if (format === "svg") {
    const svg = await QRCode.toString(payload, { ...renderOpts, type: "svg" });
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }
  return QRCode.toDataURL(payload, renderOpts);
}

export function wifiQrPayload(ssid: string, password: string, encryption: "WPA" | "WEP" | "nopass"): string {
  const esc = (v: string) => v.replace(/([\\;,:"])/g, "\\$1");
  return `WIFI:T:${encryption};S:${esc(ssid)};P:${esc(password)};;`;
}

export function vcardQrPayload(fields: {
  fullName: string;
  phone?: string;
  email?: string;
  organization?: string;
}): string {
  const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${fields.fullName}`];
  if (fields.phone) lines.push(`TEL:${fields.phone}`);
  if (fields.email) lines.push(`EMAIL:${fields.email}`);
  if (fields.organization) lines.push(`ORG:${fields.organization}`);
  lines.push("END:VCARD");
  return lines.join("\n");
}
import type { ComponentType } from "react";

import { BusinessCalculatorTool } from "@/components/tools/shared/BusinessCalculatorTool";
import { BusinessDocumentTool } from "@/components/tools/shared/BusinessDocumentTool";
import { ExifTool } from "@/components/tools/shared/ExifTool";
import { GeradorCurriculoTool } from "@/components/tools/shared/GeradorCurriculoTool";
import { HashTool } from "@/components/tools/shared/HashTool";
import { MediaAudioTool } from "@/components/tools/shared/MediaAudioTool";
import { MediaRecorderTool } from "@/components/tools/shared/MediaRecorderTool";
import { MediaToneTool } from "@/components/tools/shared/MediaToneTool";
import { MediaVideoTool } from "@/components/tools/shared/MediaVideoTool";
import { PasswordGeneratorTool } from "@/components/tools/shared/PasswordGeneratorTool";
import { SocialImageTool } from "@/components/tools/shared/SocialImageTool";
import { SocialTextTool } from "@/components/tools/shared/SocialTextTool";
import { TokenInspectorTool } from "@/components/tools/shared/TokenInspectorTool";

const calculatorSlugs = new Set([
  "cpc-calculator",
  "cpm-calculator",
  "ctr-calculator",
  "roas-calculator",
  "conversion-rate-calculator",
  "commission-calculator",
  "markup-calculator",
  "profit-margin-calculator",
  "revenue-calculator",
  "break-even-calculator",
]);

const documentMap: Record<string, string> = {
  "invoice-generator": "invoice",
  "receipt-generator": "receipt",
  "quote-estimate-generator": "quote",
  "credit-note": "credit-note",
  "proforma-invoice": "proforma",
  "purchase-order-generator": "purchase-order",
  "packing-slip": "packing-slip",
  "expense-report": "expense-report",
  "simple-bill-generator": "simple-bill",
  "timesheet-to-invoice": "timesheet-invoice",
};

const socialTextMap: Record<string, string> = {
  "social-character-counter": "character-counter",
  "caption-formatter": "caption",
  "hashtag-formatter": "hashtag",
  "line-break-formatter": "line-break",
  "thread-splitter": "thread-split",
  "gerador-de-nicks": "nicks",
};

const socialImageSlugs = new Set([
  "social-image-maker",
  "social-image-resizer",
  "profile-picture-maker",
  "instagram-post-10801080",
  "instagram-story-10801920",
  "linkedin-banner-1584396",
  "linkedin-post-1200627",
  "x-twitter-header-1500500",
  "x-twitter-post-image-1600900",
  "youtube-banner-25601440",
  "youtube-thumbnail-1280720",
]);

const mediaAudio = new Set([
  "audio-inspector",
  "audio-trimmer",
  "audio-joiner",
  "audio-fade-in-out",
  "audio-to-wav-converter",
  "audio-spectrogram",
  "change-audio-speed",
  "change-audio-volume",
  "change-tempo-keep-pitch",
  "normalize-audio",
  "pitch-shifter",
  "remove-silence",
  "reverse-audio",
  "stereo-mono",
  "waveform-viewer",
]);

const mediaVideo = new Set([
  "trim-video",
  "video-frame-extractor",
  "compress-video",
  "crop-video",
  "resize-video",
  "rotate-flip-video",
  "change-video-speed",
  "extract-audio-from-video",
  "remove-audio-from-video",
  "video-metadata",
  "video-thumbnails",
  "video-to-gif",
  "video-converter-webm-mp4",
  "images-to-gif",
]);

const mediaTone = new Set([
  "binaural-beats",
  "dtmf-tone-generator",
  "frequency-sweep",
]);

const mediaRecord = new Set([
  "voice-recorder",
  "webcam-recorder",
  "screen-recorder",
]);

export function resolveToolHost(slug: string): ComponentType | null {
  if (slug === "password-generator" || slug === "gerador-de-senha") {
    return PasswordGeneratorTool;
  }
  if (slug === "pin-generator") return () => <PasswordGeneratorTool variant="pin" />;
  if (slug === "passphrase-generator") {
    return () => <PasswordGeneratorTool variant="passphrase" />;
  }
  if (slug === "random-hex-generator") {
    return () => <PasswordGeneratorTool variant="hex" />;
  }
  if (slug === "random-base64-key-generator") {
    return () => <PasswordGeneratorTool variant="base64" />;
  }
  if (slug === "codificar-md5") return () => <HashTool algorithm="md5" />;
  if (slug === "codificar-sha1") return () => <HashTool algorithm="sha1" />;
  if (slug === "exif-viewer") return () => <ExifTool mode="view" />;
  if (slug === "exif-remover") return () => <ExifTool mode="remove" />;
  if (slug === "token-inspector") return TokenInspectorTool;
  if (slug === "gerador-de-curriculo") return GeradorCurriculoTool;

  if (calculatorSlugs.has(slug)) {
    return () => <BusinessCalculatorTool calcId={slug} />;
  }
  if (documentMap[slug]) {
    const kind = documentMap[slug];
    return () => <BusinessDocumentTool docKind={kind} />;
  }
  if (socialTextMap[slug]) {
    const mode = socialTextMap[slug];
    return () => <SocialTextTool mode={mode} />;
  }
  if (socialImageSlugs.has(slug)) {
    return () => <SocialImageTool presetSlug={slug} />;
  }
  if (mediaAudio.has(slug)) {
    return () => <MediaAudioTool operation={slug} />;
  }
  if (mediaVideo.has(slug)) {
    return () => <MediaVideoTool operation={slug} />;
  }
  if (mediaTone.has(slug)) {
    return () => <MediaToneTool operation={slug} />;
  }
  if (mediaRecord.has(slug)) {
    return () => <MediaRecorderTool mode={slug} />;
  }
  return null;
}
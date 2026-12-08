import type { ImageOutputFormat } from "@/lib/client/image";

/** Jellykit slug → target mime for one-click converters. */
export const FORMAT_PAIR_OUTPUT: Record<string, ImageOutputFormat> = {
  "jpg-to-png": "image/png",
  "png-to-jpg": "image/jpeg",
  "jpg-to-webp": "image/webp",
  "png-to-webp": "image/webp",
  "webp-to-jpg": "image/jpeg",
  "webp-to-png": "image/png",
  "avif-to-jpg": "image/jpeg",
  "avif-to-png": "image/png",
  "bmp-to-png": "image/png",
  "gif-to-png": "image/png",
};
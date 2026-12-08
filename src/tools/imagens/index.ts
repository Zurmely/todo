import { addTextToImage } from "./add-text-to-image";
import { appIconGenerator } from "./app-icon-generator";
import { avifToJpg } from "./avif-to-jpg";
import { avifToPng } from "./avif-to-png";
import { backgroundGenerator } from "./background-generator";
import { batchCompress } from "./batch-compress";
import { batchConvert } from "./batch-convert";
import { batchCrop } from "./batch-crop";
import { batchImages } from "./batch-images";
import { batchResize } from "./batch-resize";
import { batchRotate } from "./batch-rotate";
import { blurImage } from "./blur-image";
import { bmpToPng } from "./bmp-to-png";
import { browserMockup } from "./browser-mockup";
import { circleCrop } from "./circle-crop";
import { colorBlindnessSimulator } from "./color-blindness-simulator";
import { colorExtractor } from "./color-extractor";
import { colorizeImage } from "./colorize-image";
import { contactSheet } from "./contact-sheet";
import { dpiCalculator } from "./dpi-calculator";
import { duotoneGenerator } from "./duotone-generator";
import { edgeDetection } from "./edge-detection";
import { embossImage } from "./emboss-image";
import { exifRemover } from "./exif-remover";
import { exifViewer } from "./exif-viewer";
import { faviconGenerator } from "./favicon-generator";
import { filmGrain } from "./film-grain";
import { gammaCorrection } from "./gamma-correction";
import { gifMaker } from "./gif-maker";
import { gifToPng } from "./gif-to-png";
import { grayscaleImage } from "./grayscale-image";
import { halftoneGenerator } from "./halftone-generator";
import { hueShift } from "./hue-shift";
import { imageBorder } from "./image-border";
import { imageColorBlindness } from "./image-color-blindness";
import { imageCombine } from "./image-combine";
import { imageCompare } from "./image-compare";
import { imageCompress } from "./image-compress";
import { imageConvert } from "./image-convert";
import { imageCrop } from "./image-crop";
import { imageDimensions } from "./image-dimensions";
import { imageEffects } from "./image-effects";
import { imageFilters } from "./image-filters";
import { imageFlip } from "./image-flip";
import { imageMetadata } from "./image-metadata";
import { imageOptimizer } from "./image-optimizer";
import { imagePalette } from "./image-palette";
import { imagePixelate } from "./image-pixelate";
import { imageRedact } from "./image-redact";
import { imageResize } from "./image-resize";
import { imageRotate } from "./image-rotate";
import { imageSplit } from "./image-split";
import { imagesToPdf } from "./images-to-pdf";
import { imageToAscii } from "./image-to-ascii";
import { imageToBase64 } from "./image-to-base64";
import { imageToIco } from "./image-to-ico";
import { imageTransform } from "./image-transform";
import { imageViewer } from "./image-viewer";
import { imageWatermark } from "./image-watermark";
import { invertImage } from "./invert-image";
import { jpgToPng } from "./jpg-to-png";
import { jpgToWebp } from "./jpg-to-webp";
import { laptopMockup } from "./laptop-mockup";
import { memeGenerator } from "./meme-generator";
import { noiseTextureGenerator } from "./noise-texture-generator";
import { pdfToImages } from "./pdf-to-images";
import { phoneMockup } from "./phone-mockup";
import { photoEditor } from "./photo-editor";
import { photoToSketch } from "./photo-to-sketch";
import { pixelArtMaker } from "./pixel-art-maker";
import { placeholderImage } from "./placeholder-image";
import { pngToJpg } from "./png-to-jpg";
import { pngToWebp } from "./png-to-webp";
import { posterizeImage } from "./posterize-image";
import { removeBackground } from "./remove-background";
import { removeMetadata } from "./remove-metadata";
import { removeWhiteBackground } from "./remove-white-background";
import { roundedCorners } from "./rounded-corners";
import { screenshotStitchHorizontal } from "./screenshot-stitch-horizontal";
import { screenshotStitchVertical } from "./screenshot-stitch-vertical";
import { screenshotStudio } from "./screenshot-studio";
import { sepiaFilter } from "./sepia-filter";
import { signatureExtractor } from "./signature-extractor";
import { spriteSheetGenerator } from "./sprite-sheet-generator";
import { svgToPng } from "./svg-to-png";
import { sharpenImage } from "./sharpen-image";
import { solarizeImage } from "./solarize-image";
import { thresholdImage } from "./threshold-image";
import { vignetteEffect } from "./vignette-effect";
import { webcamPhoto } from "./webcam-photo";
import { webpToJpg } from "./webp-to-jpg";
import { webpToPng } from "./webp-to-png";

import type { ToolDefinition } from "../types";

export const imagensTools: ToolDefinition[] = [
  addTextToImage,
  appIconGenerator,
  avifToJpg,
  avifToPng,
  backgroundGenerator,
  batchCompress,
  batchConvert,
  batchCrop,
  batchImages,
  batchResize,
  batchRotate,
  blurImage,
  bmpToPng,
  browserMockup,
  circleCrop,
  colorBlindnessSimulator,
  colorExtractor,
  colorizeImage,
  contactSheet,
  dpiCalculator,
  duotoneGenerator,
  edgeDetection,
  embossImage,
  exifRemover,
  exifViewer,
  faviconGenerator,
  filmGrain,
  gammaCorrection,
  gifMaker,
  gifToPng,
  grayscaleImage,
  halftoneGenerator,
  hueShift,
  imageBorder,
  imageColorBlindness,
  imageCombine,
  imageCompare,
  imageCompress,
  imageConvert,
  imageCrop,
  imageDimensions,
  imageEffects,
  imageFilters,
  imageFlip,
  imageMetadata,
  imageOptimizer,
  imagePalette,
  imagePixelate,
  imageRedact,
  imageResize,
  imageRotate,
  imageSplit,
  imagesToPdf,
  imageToAscii,
  imageToBase64,
  imageToIco,
  imageTransform,
  imageViewer,
  imageWatermark,
  invertImage,
  jpgToPng,
  jpgToWebp,
  laptopMockup,
  memeGenerator,
  noiseTextureGenerator,
  pdfToImages,
  phoneMockup,
  photoEditor,
  photoToSketch,
  pixelArtMaker,
  placeholderImage,
  pngToJpg,
  pngToWebp,
  posterizeImage,
  removeBackground,
  removeMetadata,
  removeWhiteBackground,
  roundedCorners,
  screenshotStitchHorizontal,
  screenshotStitchVertical,
  screenshotStudio,
  sepiaFilter,
  signatureExtractor,
  spriteSheetGenerator,
  svgToPng,
  sharpenImage,
  solarizeImage,
  thresholdImage,
  vignetteEffect,
  webcamPhoto,
  webpToJpg,
  webpToPng,
];

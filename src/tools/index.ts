import { ZipBrowser } from "./arquivos/zip-browser";
import { BatchRename } from "./arquivos/batch-rename";
import { DecryptFile } from "./arquivos/decrypt-file";
import { DuplicateFiles } from "./arquivos/duplicate-files";
import { EncryptFile } from "./arquivos/encrypt-file";
import { FileCompare } from "./arquivos/file-compare";
import { FileInspector } from "./arquivos/file-inspector";
import { FileSizeAnalyzer } from "./arquivos/file-size-analyzer";
import { FileTypeDetector } from "./arquivos/file-type-detector";
import { FolderInspector } from "./arquivos/folder-inspector";
import { ZipCreate } from "./arquivos/zip-create";
import { ZipTool } from "./arquivos/zip-tool";
import { CsvAnalyzer } from "./dados/csv-analyzer";
import { CsvChart } from "./dados/csv-chart";
import { CsvCleaner } from "./dados/csv-cleaner";
import { CsvDelimiterConverter } from "./dados/csv-delimiter-converter";
import { CsvFormatter } from "./dados/csv-formatter";
import { CsvStudio } from "./dados/csv-studio";
import { CsvValidator } from "./dados/csv-validator";
import { CsvToJson } from "./dados/csv-to-json";
import { CsvToSql } from "./dados/csv-to-sql";
import { CsvToTsv } from "./dados/csv-to-tsv";
import { CsvMergeColumns } from "./dados/csv-merge-columns";
import { CsvSplitColumn } from "./dados/csv-split-column";
import { CsvDuplicates } from "./dados/csv-duplicates";
import { JsonDiff } from "./dados/json-diff";
import { JsonEscape } from "./dados/json-escape";
import { JsonFlatten } from "./dados/json-flatten";
import { JsonFormatter } from "./dados/json-formatter";
import { JsonMinifier } from "./dados/json-minifier";
import { JsonSchema } from "./dados/json-schema";
import { JsonSortKeys } from "./dados/json-sort-keys";
import { JsonStudio } from "./dados/json-studio";
import { JsonUnescape } from "./dados/json-unescape";
import { JsonUnflatten } from "./dados/json-unflatten";
import { JsonValidator } from "./dados/json-validator";
import { JsonViewer } from "./dados/json-viewer";
import { JsonToCsv } from "./dados/json-to-csv";
import { JsonToSql } from "./dados/json-to-sql";
import { JsonToTypescript } from "./dados/json-to-typescript";
import { JsonPath } from "./dados/json-path";
import { CsvMissing } from "./dados/csv-missing";
import { MockCsv } from "./dados/mock-csv";
import { MockDataGenerator } from "./dados/mock-data-generator";
import { PercentileCalculator } from "./dados/percentile-calculator";
import { CsvSortFilter } from "./dados/csv-sort-filter";
import { StandardDeviation } from "./dados/standard-deviation";
import { StatisticsCalculator } from "./dados/statistics-calculator";
import { TsvToCsv } from "./dados/tsv-to-csv";
import { YamlJson } from "./dados/yaml-json";
import { desenvolvedorTools } from "./desenvolvedor/bundle";
import { AspectRatio } from "./design/aspect-ratio";
import { BorderRadius } from "./design/border-radius";
import { CssBlobGenerator } from "./design/css-blob-generator";
import { CssButtonGenerator } from "./design/css-button-generator";
import { CssNoiseGenerator } from "./design/css-noise-generator";
import { ColorPicker4devs } from "./design/color-picker-4devs";
import { ColorTools as DesignColorTools } from "./design/color-tools";
import { DpiCalculator } from "./design/dpi-calculator";
import { FontPairing } from "./design/font-pairing";
import { FontInspector } from "./design/font-inspector";
import { GlassmorphismGenerator } from "./design/glassmorphism-generator";
import { GradientGenerator } from "./design/gradient-generator";
import { NeoBrutalismGenerator } from "./design/neo-brutalism-generator";
import { NeumorphismGenerator } from "./design/neumorphism-generator";
import { PaletteGenerator } from "./design/palette-generator";
import { ResponsiveFontCalculator } from "./design/responsive-font-calculator";
import { SvgInspector } from "./design/svg-inspector";
import { SvgOptimizer } from "./design/svg-optimizer";
import { SvgTools } from "./design/svg-tools";
import { CssShadow } from "./design/css-shadow";
import { SpacingCalculator } from "./design/spacing-calculator";
import { TextShadowGenerator } from "./design/text-shadow-generator";
import { TypeScale } from "./design/type-scale";
import { audioFadeInOutTool } from "./midia/audio-fade-in-out";
import { audioInspectorTool } from "./midia/audio-inspector";
import { audioJoinerTool } from "./midia/audio-joiner";
import { audioSpectrogramTool } from "./midia/audio-spectrogram";
import { audioToWavConverterTool } from "./midia/audio-to-wav-converter";
import { audioTrimmerTool } from "./midia/audio-trimmer";
import { binauralBeatsTool } from "./midia/binaural-beats";
import { changeAudioSpeedTool } from "./midia/change-audio-speed";
import { changeAudioVolumeTool } from "./midia/change-audio-volume";
import { changeTempoKeepPitchTool } from "./midia/change-tempo-keep-pitch";
import { changeVideoSpeedTool } from "./midia/change-video-speed";
import { compressVideoTool } from "./midia/compress-video";
import { cropVideoTool } from "./midia/crop-video";
import { dtmfToneGeneratorTool } from "./midia/dtmf-tone-generator";
import { extractAudioFromVideoTool } from "./midia/extract-audio-from-video";
import { frequencySweepTool } from "./midia/frequency-sweep";
import { imagesToGifTool } from "./midia/images-to-gif";
import { normalizeAudioTool } from "./midia/normalize-audio";
import { pitchShifterTool } from "./midia/pitch-shifter";
import { removeAudioFromVideoTool } from "./midia/remove-audio-from-video";
import { removeSilenceTool } from "./midia/remove-silence";
import { resizeVideoTool } from "./midia/resize-video";
import { reverseAudioTool } from "./midia/reverse-audio";
import { rotateFlipVideoTool } from "./midia/rotate-flip-video";
import { screenRecorderTool } from "./midia/screen-recorder";
import { stereoMonoTool } from "./midia/stereo-mono";
import { trimVideoTool } from "./midia/trim-video";
import { videoConverterWebmMp4Tool } from "./midia/video-converter-webm-mp4";
import { videoFrameExtractorTool } from "./midia/video-frame-extractor";
import { videoMetadataTool } from "./midia/video-metadata";
import { videoThumbnailsTool } from "./midia/video-thumbnails";
import { videoToGifTool } from "./midia/video-to-gif";
import { voiceRecorderTool } from "./midia/voice-recorder";
import { waveformViewerTool } from "./midia/waveform-viewer";
import { webcamRecorderTool } from "./midia/webcam-recorder";
import { breakEvenCalculatorTool } from "./negocios/break-even-calculator";
import { commissionCalculatorTool } from "./negocios/commission-calculator";
import { conversionRateCalculatorTool } from "./negocios/conversion-rate-calculator";
import { cpcCalculatorTool } from "./negocios/cpc-calculator";
import { cpmCalculatorTool } from "./negocios/cpm-calculator";
import { creditNoteTool } from "./negocios/credit-note";
import { ctrCalculatorTool } from "./negocios/ctr-calculator";
import { expenseReportTool } from "./negocios/expense-report";
import { geradorDeCurriculoTool } from "./negocios/gerador-de-curriculo";
import { invoiceGeneratorTool } from "./negocios/invoice-generator";
import { markupCalculatorTool } from "./negocios/markup-calculator";
import { packingSlipTool } from "./negocios/packing-slip";
import { profitMarginCalculatorTool } from "./negocios/profit-margin-calculator";
import { proformaInvoiceTool } from "./negocios/proforma-invoice";
import { purchaseOrderGeneratorTool } from "./negocios/purchase-order-generator";
import { quoteEstimateGeneratorTool } from "./negocios/quote-estimate-generator";
import { receiptGeneratorTool } from "./negocios/receipt-generator";
import { revenueCalculatorTool } from "./negocios/revenue-calculator";
import { roasCalculatorTool } from "./negocios/roas-calculator";
import { simpleBillGeneratorTool } from "./negocios/simple-bill-generator";
import { timesheetToInvoiceTool } from "./negocios/timesheet-to-invoice";
import { codificarMd5Tool } from "./seguranca/codificar-md5";
import { codificarSha1Tool } from "./seguranca/codificar-sha1";
import { exifRemoverTool } from "./seguranca/exif-remover";
import { exifViewerTool } from "./seguranca/exif-viewer";
import { geradorDeSenhaTool } from "./seguranca/gerador-de-senha";
import { passphraseGeneratorTool } from "./seguranca/passphrase-generator";
import { pinGeneratorTool } from "./seguranca/pin-generator";
import { randomBase64KeyGeneratorTool } from "./seguranca/random-base64-key-generator";
import { randomHexGeneratorTool } from "./seguranca/random-hex-generator";
import { tokenInspectorTool } from "./seguranca/token-inspector";
import { captionFormatterTool } from "./social/caption-formatter";
import { geradorDeNicksTool } from "./social/gerador-de-nicks";
import { hashtagFormatterTool } from "./social/hashtag-formatter";
import { instagramPost10801080Tool } from "./social/instagram-post-10801080";
import { instagramStory10801920Tool } from "./social/instagram-story-10801920";
import { lineBreakFormatterTool } from "./social/line-break-formatter";
import { linkedinBanner1584396Tool } from "./social/linkedin-banner-1584396";
import { linkedinPost1200627Tool } from "./social/linkedin-post-1200627";
import { profilePictureMakerTool } from "./social/profile-picture-maker";
import { socialCharacterCounterTool } from "./social/social-character-counter";
import { socialImageMakerTool } from "./social/social-image-maker";
import { socialImageResizerTool } from "./social/social-image-resizer";
import { threadSplitterTool } from "./social/thread-splitter";
import { xTwitterHeader1500500Tool } from "./social/x-twitter-header-1500500";
import { xTwitterPostImage1600900Tool } from "./social/x-twitter-post-image-1600900";
import { youtubeBanner25601440Tool } from "./social/youtube-banner-25601440";
import { youtubeThumbnail1280720Tool } from "./social/youtube-thumbnail-1280720";
import { imagensTools } from "./imagens";
import { pdfTools } from "./pdf";
import type { CategoryId, ToolDefinition } from "./types";
import { textoUtilidadesTools } from "./texto-utilidades.generated";

import { tool_pix_payload_qr } from "./brasil/pix-payload-qr";
import { tool_boleto_linha_digitavel } from "./brasil/boleto-linha-digitavel";
import { tool_gerador_cpf } from "./brasil/gerador-cpf";
import { tool_validador_cpf } from "./brasil/validador-cpf";
import { tool_gerador_cnpj } from "./brasil/gerador-cnpj";
import { tool_validador_cnpj } from "./brasil/validador-cnpj";
import { tool_cnpj_alfanumerico } from "./brasil/cnpj-alfanumerico";
import { tool_gerador_rg } from "./brasil/gerador-rg";
import { tool_validador_rg } from "./brasil/validador-rg";
import { tool_gerador_cnh } from "./brasil/gerador-cnh";
import { tool_validador_cnh } from "./brasil/validador-cnh";
import { tool_gerador_pis_pasep } from "./brasil/gerador-pis-pasep";
import { tool_validador_pis_pasep } from "./brasil/validador-pis-pasep";
import { tool_gerador_titulo_eleitor } from "./brasil/gerador-titulo-eleitor";
import { tool_validador_titulo_eleitor } from "./brasil/validador-titulo-eleitor";
import { tool_gerador_certidoes } from "./brasil/gerador-certidoes";
import { tool_validador_certidoes } from "./brasil/validador-certidoes";
import { tool_gerador_inscricao_estadual } from "./brasil/gerador-inscricao-estadual";
import { tool_validador_inscricao_estadual } from "./brasil/validador-inscricao-estadual";
import { tool_gerador_empresas } from "./brasil/gerador-empresas";
import { tool_gerador_conta_bancaria } from "./brasil/gerador-conta-bancaria";
import { tool_validador_conta_bancaria } from "./brasil/validador-conta-bancaria";
import { tool_consulta_numero_banco } from "./brasil/consulta-numero-banco";
import { tool_gerador_placa_veiculos } from "./brasil/gerador-placa-veiculos";
import { tool_validador_placa_mercosul } from "./brasil/validador-placa-mercosul";
import { tool_gerador_renavam } from "./brasil/gerador-renavam";
import { tool_validador_renavam } from "./brasil/validador-renavam";
import { tool_gerador_veiculos } from "./brasil/gerador-veiculos";
import { tool_calculo_ferias } from "./brasil/calculo-ferias";
import { tool_calculadora_rescisao } from "./brasil/calculadora-rescisao";
import { tool_calculadora_clt } from "./brasil/calculadora-clt";
import { tool_calculadora_fgts } from "./brasil/calculadora-fgts";
import { tool_salario_liquido } from "./brasil/salario-liquido";
import { tool_simples_nacional } from "./brasil/simples-nacional";
import { tool_consulta_cep } from "./brasil/consulta-cep";
import { tool_gerador_cep } from "./brasil/gerador-cep";
import { tool_contrato_social } from "./brasil/contrato-social";
import { tool_validador_chave_nfe } from "./brasil/validador-chave-nfe";
import { tool_gerador_cartao_credito } from "./brasil/gerador-cartao-credito";
import { tool_validador_cartao_credito } from "./brasil/validador-cartao-credito";
import { tool_gerador_pessoas } from "./brasil/gerador-pessoas";
import { tool_calculadora_porcentagem } from "./matematica/calculadora-porcentagem";
import { tool_conversor_numeros_romanos } from "./matematica/conversor-numeros-romanos";
import { tool_mdc } from "./matematica/mdc";
import { tool_mmc } from "./matematica/mmc";
import { tool_regra_de_3_simples } from "./matematica/regra-de-3-simples";
import { tool_fatorar_numero } from "./matematica/fatorar-numero";
import { tool_area_circulo } from "./matematica/area-circulo";
import { tool_area_quadrado } from "./matematica/area-quadrado";
import { tool_area_retangulo } from "./matematica/area-retangulo";
import { tool_area_triangulo } from "./matematica/area-triangulo";
import { tool_area_trapezio } from "./matematica/area-trapezio";
import { tool_area_paralelogramo } from "./matematica/area-paralelogramo";
import { tool_area_losango } from "./matematica/area-losango";
import { tool_area_elipse } from "./matematica/area-elipse";
import { tool_area_hexagono } from "./matematica/area-hexagono";
import { tool_area_pentagono } from "./matematica/area-pentagono";
import { tool_area_poligono_regular } from "./matematica/area-poligono-regular";
import { tool_area_coroa_circular } from "./matematica/area-coroa-circular";
import { tool_area_setor_circular } from "./matematica/area-setor-circular";

const brasilMatematicaTools: ToolDefinition[] = [
  tool_pix_payload_qr,
  tool_boleto_linha_digitavel,
  tool_gerador_cpf,
  tool_validador_cpf,
  tool_gerador_cnpj,
  tool_validador_cnpj,
  tool_cnpj_alfanumerico,
  tool_gerador_rg,
  tool_validador_rg,
  tool_gerador_cnh,
  tool_validador_cnh,
  tool_gerador_pis_pasep,
  tool_validador_pis_pasep,
  tool_gerador_titulo_eleitor,
  tool_validador_titulo_eleitor,
  tool_gerador_certidoes,
  tool_validador_certidoes,
  tool_gerador_inscricao_estadual,
  tool_validador_inscricao_estadual,
  tool_gerador_empresas,
  tool_gerador_conta_bancaria,
  tool_validador_conta_bancaria,
  tool_consulta_numero_banco,
  tool_gerador_placa_veiculos,
  tool_validador_placa_mercosul,
  tool_gerador_renavam,
  tool_validador_renavam,
  tool_gerador_veiculos,
  tool_calculo_ferias,
  tool_calculadora_rescisao,
  tool_calculadora_clt,
  tool_calculadora_fgts,
  tool_salario_liquido,
  tool_simples_nacional,
  tool_consulta_cep,
  tool_gerador_cep,
  tool_contrato_social,
  tool_validador_chave_nfe,
  tool_gerador_cartao_credito,
  tool_validador_cartao_credito,
  tool_gerador_pessoas,
  tool_calculadora_porcentagem,
  tool_conversor_numeros_romanos,
  tool_mdc,
  tool_mmc,
  tool_regra_de_3_simples,
  tool_fatorar_numero,
  tool_area_circulo,
  tool_area_quadrado,
  tool_area_retangulo,
  tool_area_triangulo,
  tool_area_trapezio,
  tool_area_paralelogramo,
  tool_area_losango,
  tool_area_elipse,
  tool_area_hexagono,
  tool_area_pentagono,
  tool_area_poligono_regular,
  tool_area_coroa_circular,
  tool_area_setor_circular,
];

const midiaNegociosSocialSegurancaTools = [
  audioFadeInOutTool,
  audioInspectorTool,
  audioJoinerTool,
  audioSpectrogramTool,
  audioToWavConverterTool,
  audioTrimmerTool,
  binauralBeatsTool,
  changeAudioSpeedTool,
  changeAudioVolumeTool,
  changeTempoKeepPitchTool,
  changeVideoSpeedTool,
  compressVideoTool,
  cropVideoTool,
  dtmfToneGeneratorTool,
  extractAudioFromVideoTool,
  frequencySweepTool,
  imagesToGifTool,
  normalizeAudioTool,
  pitchShifterTool,
  removeAudioFromVideoTool,
  removeSilenceTool,
  resizeVideoTool,
  reverseAudioTool,
  rotateFlipVideoTool,
  screenRecorderTool,
  stereoMonoTool,
  trimVideoTool,
  videoConverterWebmMp4Tool,
  videoFrameExtractorTool,
  videoMetadataTool,
  videoThumbnailsTool,
  videoToGifTool,
  voiceRecorderTool,
  waveformViewerTool,
  webcamRecorderTool,
  breakEvenCalculatorTool,
  commissionCalculatorTool,
  conversionRateCalculatorTool,
  cpcCalculatorTool,
  cpmCalculatorTool,
  creditNoteTool,
  ctrCalculatorTool,
  expenseReportTool,
  geradorDeCurriculoTool,
  invoiceGeneratorTool,
  markupCalculatorTool,
  packingSlipTool,
  profitMarginCalculatorTool,
  proformaInvoiceTool,
  purchaseOrderGeneratorTool,
  quoteEstimateGeneratorTool,
  receiptGeneratorTool,
  revenueCalculatorTool,
  roasCalculatorTool,
  simpleBillGeneratorTool,
  timesheetToInvoiceTool,
  codificarMd5Tool,
  codificarSha1Tool,
  exifRemoverTool,
  exifViewerTool,
  geradorDeSenhaTool,
  passphraseGeneratorTool,
  pinGeneratorTool,
  randomBase64KeyGeneratorTool,
  randomHexGeneratorTool,
  tokenInspectorTool,
  captionFormatterTool,
  geradorDeNicksTool,
  hashtagFormatterTool,
  instagramPost10801080Tool,
  instagramStory10801920Tool,
  lineBreakFormatterTool,
  linkedinBanner1584396Tool,
  linkedinPost1200627Tool,
  profilePictureMakerTool,
  socialCharacterCounterTool,
  socialImageMakerTool,
  socialImageResizerTool,
  threadSplitterTool,
  xTwitterHeader1500500Tool,
  xTwitterPostImage1600900Tool,
  youtubeBanner25601440Tool,
  youtubeThumbnail1280720Tool,
] as const satisfies ToolDefinition[];

export type { CategoryId, Priority, ToolDefinition, ToolSource } from "./types";
export { defineTool } from "./define";

const designDadosArquivosTools: ToolDefinition[] = [
  ZipBrowser,
  BatchRename,
  DecryptFile,
  DuplicateFiles,
  EncryptFile,
  FileCompare,
  FileInspector,
  FileSizeAnalyzer,
  FileTypeDetector,
  FolderInspector,
  ZipCreate,
  ZipTool,
  CsvAnalyzer,
  CsvChart,
  CsvCleaner,
  CsvDelimiterConverter,
  CsvFormatter,
  CsvStudio,
  CsvValidator,
  CsvToJson,
  CsvToSql,
  CsvToTsv,
  CsvMergeColumns,
  CsvSplitColumn,
  CsvDuplicates,
  JsonDiff,
  JsonEscape,
  JsonFlatten,
  JsonFormatter,
  JsonMinifier,
  JsonSchema,
  JsonSortKeys,
  JsonStudio,
  JsonUnescape,
  JsonUnflatten,
  JsonValidator,
  JsonViewer,
  JsonToCsv,
  JsonToSql,
  JsonToTypescript,
  JsonPath,
  CsvMissing,
  MockCsv,
  MockDataGenerator,
  PercentileCalculator,
  CsvSortFilter,
  StandardDeviation,
  StatisticsCalculator,
  TsvToCsv,
  YamlJson,
  AspectRatio,
  BorderRadius,
  CssBlobGenerator,
  CssButtonGenerator,
  CssNoiseGenerator,
  ColorPicker4devs,
  DpiCalculator,
  FontPairing,
  FontInspector,
  GlassmorphismGenerator,
  GradientGenerator,
  NeoBrutalismGenerator,
  NeumorphismGenerator,
  PaletteGenerator,
  ResponsiveFontCalculator,
  SvgInspector,
  SvgOptimizer,
  SvgTools,
  CssShadow,
  SpacingCalculator,
  TextShadowGenerator,
  TypeScale,
  DesignColorTools,
];

export const tools: ToolDefinition[] = [
  ...textoUtilidadesTools,
  ...imagensTools,
  ...desenvolvedorTools,
  ...pdfTools,
  ...brasilMatematicaTools,
  ...designDadosArquivosTools,
  ...midiaNegociosSocialSegurancaTools,
];

const seen = new Set<string>();
for (const tool of tools) {
  const key = `${tool.category}/${tool.slug}`;
  if (seen.has(key)) {
    throw new Error(`Duplicate tool registry entry: ${key}`);
  }
  seen.add(key);
}

export function getTool(
  category: string,
  slug: string,
): ToolDefinition | undefined {
  return tools.find((tool) => tool.category === category && tool.slug === slug);
}

export function toolsIn(category: CategoryId): ToolDefinition[] {
  return tools.filter((tool) => tool.category === category);
}

export function featuredTools(): ToolDefinition[] {
  const featured = tools.filter((tool) => tool.featured);
  if (featured.length > 0) return featured;
  return tools.filter((tool) => tool.priority === "p0");
}

export function toolPath(tool: Pick<ToolDefinition, "category" | "slug">): string {
  return `/${tool.category}/${tool.slug}`;
}
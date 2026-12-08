import { MarkdownEditor } from "./texto/markdown-editor";
import { QrGenerator } from "./utilidades/qr-generator";
import { PasswordGenerator } from "./seguranca/password-generator";
import { CaseConverter } from "./texto/case-converter";
import { WordCounter } from "./texto/word-counter";
import { ContadorDeCaracteres } from "./texto/contador-de-caracteres";
import { GeradorLoremIpsum } from "./texto/gerador-lorem-ipsum";
import { MaiusculasMinusculas } from "./texto/maiusculas-minusculas";
import { RemoverAcentos } from "./texto/remover-acentos";
import { TextCleaner } from "./texto/text-cleaner";
import { TextRedactor } from "./texto/text-redactor";
import { InverterTexto } from "./texto/inverter-texto";
import { TrimWhitespace } from "./texto/trim-whitespace";
import { RemoveEmptyLines } from "./texto/remove-empty-lines";
import { SortLines } from "./texto/sort-lines";
import { FindReplace } from "./texto/find-replace";
import { TextDiff } from "./texto/text-diff";
import { MarkdownDiff } from "./texto/markdown-diff";
import { MarkdownPreview } from "./texto/markdown-preview";
import { MarkdownLinkExtractor } from "./texto/markdown-link-extractor";
import { TextoParaHtml } from "./texto/texto-para-html";
import { ExtractEmails } from "./texto/extract-emails";
import { ExtractUrls } from "./texto/extract-urls";
import { ExtractPhoneNumbers } from "./texto/extract-phone-numbers";
import { ExtractHashtags } from "./texto/extract-hashtags";
import { ExtractMentions } from "./texto/extract-mentions";
import { ExtractNumbers } from "./texto/extract-numbers";
import { DividirString } from "./texto/dividir-string";
import { CortarTextos } from "./texto/cortar-textos";
import { GeradorNumerosAleatorios } from "./utilidades/gerador-numeros-aleatorios";
import { SorteadorNumeros } from "./utilidades/sorteador-numeros";
import { DiferencaDiasEntreDatas } from "./utilidades/diferenca-dias-entre-datas";
import { SomarDiasEmDatas } from "./utilidades/somar-dias-em-datas";
import { SimpleInterest } from "./utilidades/simple-interest";
import { DiscountCalculator } from "./utilidades/discount-calculator";
import { TipCalculator } from "./utilidades/tip-calculator";
import { UnitConverter } from "./utilidades/unit-converter";
import { ReadingTime } from "./texto/reading-time";
import { ColocarEmOrdemAlfabetica } from "./texto/colocar-em-ordem-alfabetica";
import { GeradorNomes } from "./texto/gerador-nomes";
import { NumeroPorExtenso } from "./texto/numero-por-extenso";
import { BoldTextGenerator } from "./texto/bold-text-generator";
import { ItalicTextGenerator } from "./texto/italic-text-generator";
import { BubbleText } from "./texto/bubble-text";
import { CursiveTextGenerator } from "./texto/cursive-text-generator";
import { FancyTextGenerator } from "./texto/fancy-text-generator";
import { FancyTextToPlainText } from "./texto/fancy-text-to-plain-text";
import { GeradorLetrasDiferentes } from "./texto/gerador-letras-diferentes";
import { HtmlToMarkdown } from "./texto/html-to-markdown";
import { ContadorOcorrenciaPalavra } from "./texto/contador-ocorrencia-palavra";
import { CorretorOrtografico } from "./texto/corretor-ortografico";
import { DuplicateWordFinder } from "./texto/duplicate-word-finder";
import { EncryptText } from "./texto/encrypt-text";
import { DecryptText } from "./texto/decrypt-text";
import { InformacoesCaractere } from "./texto/informacoes-caractere";
import { CompoundInterest } from "./utilidades/compound-interest";
import { ScientificCalculatorPro } from "./utilidades/scientific-calculator-pro";
import { SubtrairDiasEmDatas } from "./utilidades/subtrair-dias-em-datas";
import { AddSubtractDays } from "./utilidades/add-subtract-days";
import { AgeCalculator } from "./utilidades/age-calculator";
import { AmountInWords } from "./utilidades/amount-in-words";
import { AreaConverter } from "./utilidades/area-converter";
import { AverageCalculator } from "./utilidades/average-calculator";
import { BmiCalculator } from "./utilidades/bmi-calculator";
import { BytesConverter } from "./utilidades/bytes-converter";
import { CagrCalculator } from "./utilidades/cagr-calculator";
import { CalorieCalculator } from "./utilidades/calorie-calculator";
import { ContactQrCodeVcard } from "./utilidades/contact-qr-code-vcard";
import { Countdown } from "./utilidades/countdown";
import { CountdownTimer } from "./utilidades/countdown-timer";
import { DiceRoller } from "./utilidades/dice-roller";
import { DurationCalculator } from "./utilidades/duration-calculator";
import { EmiCalculator } from "./utilidades/emi-calculator";
import { ExponentRootCalculator } from "./utilidades/exponent-root-calculator";
import { FactorialCalculator } from "./utilidades/factorial-calculator";
import { FractionCalculator } from "./utilidades/fraction-calculator";
import { FreelanceRateCalculator } from "./utilidades/freelance-rate-calculator";
import { FuelCostCalculator } from "./utilidades/fuel-cost-calculator";
import { GcdLcmCalculator } from "./utilidades/gcd-lcm-calculator";
import { HourlyAnnualSalary } from "./utilidades/hourly-annual-salary";
import { InflationCalculator } from "./utilidades/inflation-calculator";
import { Iso8601Formatter } from "./utilidades/iso-8601-formatter";
import { BarcodeGenerator } from "./utilidades/barcode-generator";
import { Ean13Barcode } from "./utilidades/ean-13-barcode";
import { ElectricityCostCalculator } from "./utilidades/electricity-cost-calculator";
import { LetrasPersonalizadas } from "./texto/letras-personalizadas";
import { LineNumbers } from "./texto/line-numbers";
import { LoanCalculator } from "./utilidades/loan-calculator";
import { LogarithmCalculator } from "./utilidades/logarithm-calculator";
import { MarkdownFormatter } from "./texto/markdown-formatter";
import { MarkdownToHtml } from "./texto/markdown-to-html";
import { MarkdownToc } from "./texto/markdown-toc";
import { Metronome } from "./utilidades/metronome";
import { MeuIp } from "./utilidades/meu-ip";
import { MeuSistemaOperacional } from "./utilidades/meu-sistema-operacional";
import { ModuloCalculator } from "./utilidades/modulo-calculator";
import { MortgageCalculator } from "./utilidades/mortgage-calculator";
import { PercentageChange } from "./utilidades/percentage-change";
import { ParagraphCounter } from "./texto/paragraph-counter";
import { PomodoroTimer } from "./utilidades/pomodoro-timer";
import { PrimeChecker } from "./utilidades/prime-checker";
import { ProportionCalculator } from "./utilidades/proportion-calculator";
import { QrScanner } from "./utilidades/qr-scanner";
import { QuadraticSolver } from "./utilidades/quadratic-solver";
import { RandomColor } from "./utilidades/random-color";
import { RandomNameGenerator } from "./utilidades/random-name-generator";
import { RandomPicker } from "./utilidades/random-picker";
import { RatioCalculator } from "./utilidades/ratio-calculator";
import { RelativeTime } from "./utilidades/relative-time";
import { RemoveDuplicateLines } from "./texto/remove-duplicate-lines";
import { RemoveExtraSpaces } from "./texto/remove-extra-spaces";
import { TrocarQuebrasLinha } from "./texto/trocar-quebras-linha";
import { RepeatedPhraseFinder } from "./texto/repeated-phrase-finder";
import { ResolutionCalculator } from "./utilidades/resolution-calculator";
import { RestoDivisao } from "./matematica/resto-divisao";
import { ReverseLinesTool } from "./texto/reverse-lines-tool";
import { RoiCalculator } from "./utilidades/roi-calculator";
import { RuleOf72 } from "./utilidades/rule-of-72";
import { RunningPace } from "./utilidades/running-pace";
import { SavingsGoal } from "./utilidades/savings-goal";
import { SentenceCounter } from "./texto/sentence-counter";
import { ShuffleLines } from "./texto/shuffle-lines";
import { SimbolosParaCopiar } from "./texto/simbolos-para-copiar";
import { SipCalculator } from "./utilidades/sip-calculator";
import { SmallCapsText } from "./texto/small-caps-text";
import { SmartQuotes } from "./texto/smart-quotes";
import { SpeedConverter } from "./utilidades/speed-converter";
import { SplitBill } from "./utilidades/split-bill";
import { Stopwatch } from "./utilidades/stopwatch";
import { StrikethroughText } from "./texto/strikethrough-text";
import { StripHtmlTags } from "./texto/strip-html-tags";
import { TemperatureConverter } from "./utilidades/temperature-converter";
import { TextAnalyzer } from "./texto/text-analyzer";
import { TimeCalculator } from "./utilidades/time-calculator";
import { TimeZoneConverter } from "./utilidades/time-zone-converter";
import { ToneGenerator } from "./utilidades/tone-generator";
import { UnitPriceCompare } from "./utilidades/unit-price-compare";
import { UpcABarcode } from "./utilidades/upc-a-barcode";
import { UpsideDownText } from "./texto/upside-down-text";
import { VatCalculator } from "./utilidades/vat-calculator";
import { VolumeConverter } from "./utilidades/volume-converter";
import { WeekNumber } from "./utilidades/week-number";
import { WeightConverter } from "./utilidades/weight-converter";
import { WeightedAverage } from "./utilidades/weighted-average";
import { NoiseGenerator } from "./utilidades/noise-generator";
import { WifiQrCode } from "./utilidades/wifi-qr-code";
import { WorkingDays } from "./utilidades/working-days";
import { WorldClock } from "./utilidades/world-clock";

import type { ToolDefinition } from "./types";

export const textoUtilidadesTools: ToolDefinition[] = [
  MarkdownEditor,
  QrGenerator,
  PasswordGenerator,
  CaseConverter,
  WordCounter,
  ContadorDeCaracteres,
  GeradorLoremIpsum,
  MaiusculasMinusculas,
  RemoverAcentos,
  TextCleaner,
  TextRedactor,
  InverterTexto,
  TrimWhitespace,
  RemoveEmptyLines,
  SortLines,
  FindReplace,
  TextDiff,
  MarkdownDiff,
  MarkdownPreview,
  MarkdownLinkExtractor,
  TextoParaHtml,
  ExtractEmails,
  ExtractUrls,
  ExtractPhoneNumbers,
  ExtractHashtags,
  ExtractMentions,
  ExtractNumbers,
  DividirString,
  CortarTextos,
  GeradorNumerosAleatorios,
  SorteadorNumeros,
  DiferencaDiasEntreDatas,
  SomarDiasEmDatas,
  SimpleInterest,
  DiscountCalculator,
  TipCalculator,
  UnitConverter,
  ReadingTime,
  ColocarEmOrdemAlfabetica,
  GeradorNomes,
  NumeroPorExtenso,
  BoldTextGenerator,
  ItalicTextGenerator,
  BubbleText,
  CursiveTextGenerator,
  FancyTextGenerator,
  FancyTextToPlainText,
  GeradorLetrasDiferentes,
  HtmlToMarkdown,
  ContadorOcorrenciaPalavra,
  CorretorOrtografico,
  DuplicateWordFinder,
  EncryptText,
  DecryptText,
  InformacoesCaractere,
  CompoundInterest,
  ScientificCalculatorPro,
  SubtrairDiasEmDatas,
  AddSubtractDays,
  AgeCalculator,
  AmountInWords,
  AreaConverter,
  AverageCalculator,
  BmiCalculator,
  BytesConverter,
  CagrCalculator,
  CalorieCalculator,
  ContactQrCodeVcard,
  Countdown,
  CountdownTimer,
  DiceRoller,
  DurationCalculator,
  EmiCalculator,
  ExponentRootCalculator,
  FactorialCalculator,
  FractionCalculator,
  FreelanceRateCalculator,
  FuelCostCalculator,
  GcdLcmCalculator,
  HourlyAnnualSalary,
  InflationCalculator,
  Iso8601Formatter,
  BarcodeGenerator,
  Ean13Barcode,
  ElectricityCostCalculator,
  LetrasPersonalizadas,
  LineNumbers,
  LoanCalculator,
  LogarithmCalculator,
  MarkdownFormatter,
  MarkdownToHtml,
  MarkdownToc,
  Metronome,
  MeuIp,
  MeuSistemaOperacional,
  ModuloCalculator,
  MortgageCalculator,
  PercentageChange,
  ParagraphCounter,
  PomodoroTimer,
  PrimeChecker,
  ProportionCalculator,
  QrScanner,
  QuadraticSolver,
  RandomColor,
  RandomNameGenerator,
  RandomPicker,
  RatioCalculator,
  RelativeTime,
  RemoveDuplicateLines,
  RemoveExtraSpaces,
  TrocarQuebrasLinha,
  RepeatedPhraseFinder,
  ResolutionCalculator,
  RestoDivisao,
  ReverseLinesTool,
  RoiCalculator,
  RuleOf72,
  RunningPace,
  SavingsGoal,
  SentenceCounter,
  ShuffleLines,
  SimbolosParaCopiar,
  SipCalculator,
  SmallCapsText,
  SmartQuotes,
  SpeedConverter,
  SplitBill,
  Stopwatch,
  StrikethroughText,
  StripHtmlTags,
  TemperatureConverter,
  TextAnalyzer,
  TimeCalculator,
  TimeZoneConverter,
  ToneGenerator,
  UnitPriceCompare,
  UpcABarcode,
  UpsideDownText,
  VatCalculator,
  VolumeConverter,
  WeekNumber,
  WeightConverter,
  WeightedAverage,
  NoiseGenerator,
  WifiQrCode,
  WorkingDays,
  WorldClock,
];

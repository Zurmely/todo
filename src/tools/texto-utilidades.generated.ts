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
];

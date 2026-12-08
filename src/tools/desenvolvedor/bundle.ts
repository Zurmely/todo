import { ColorTools } from "./color-tools";
import { RegexTester } from "./regex-tester";
import { Base64 } from "./base64";
import { ContrastChecker } from "./contrast-checker";
import { DiffChecker } from "./diff-checker";
import { GeradorMetaTags } from "./gerador-meta-tags";
import { HashGenerator } from "./hash-generator";
import { JwtDecoder } from "./jwt-decoder";
import { TimestampConverter } from "./timestamp-converter";
import { UrlCleaner } from "./url-cleaner";
import { UuidGenerator } from "./uuid-generator";
import { TotpGenerator } from "./totp-generator";
import { Tool8pxGrid } from "./8px-grid";
import { DotCase } from "./dot-case";
import { AsciiTable } from "./ascii-table";
import { AxiosGenerator } from "./axios-generator";
import { Base32Encoder } from "./base32-encoder";
import { Base64Decode } from "./base64-decode";
import { Base64Codec } from "./base64-codec";
import { BrowserInfo } from "./browser-info";
import { Crc32 } from "./crc32";
import { CamelCase } from "./camel-case";
import { ChmodCalculator } from "./chmod-calculator";
import { CodeToImage } from "./code-to-image";
import { ConstantCase } from "./constant-case";
import { ConventionalCommit } from "./conventional-commit";
import { CronHelper } from "./cron-helper";
import { ClampGenerator } from "./clamp-generator";
import { CssFormatter } from "./css-formatter";
import { CssMinifier } from "./css-minifier";
import { CssPlayground } from "./css-playground";
import { CurlConverter } from "./curl-converter";
import { CurlGenerator } from "./curl-generator";
import { FetchGenerator } from "./fetch-generator";
import { FileHash } from "./file-hash";
import { GitBranchName } from "./git-branch-name";
import { GitCommands } from "./git-commands";
import { GithubUrlParser } from "./github-url-parser";
import { GitignoreGenerator } from "./gitignore-generator";
import { GoldenRatio } from "./golden-ratio";
import { HexDecode } from "./hex-decode";
import { HexEncode } from "./hex-encode";
import { HexViewer } from "./hex-viewer";
import { HtmlPlayground } from "./html-playground";
import { HtmlDecode } from "./html-decode";
import { HtmlEncode } from "./html-encode";
import { HtmlFormatter } from "./html-formatter";
import { HtmlMinifier } from "./html-minifier";
import { HttpClient } from "./http-client";
import { HttpHeaders } from "./http-headers";
import { HttpStatusCodes } from "./http-status-codes";
import { HttpieGenerator } from "./httpie-generator";
import { IpConverter } from "./ip-converter";
import { IpRangeCidr } from "./ip-range-cidr";
import { Ipv6Calculator } from "./ipv6-calculator";
import { JavascriptPlayground } from "./javascript-playground";
import { JwtGenerator } from "./jwt-generator";
import { KebabCase } from "./kebab-case";
import { KeyPairGenerator } from "./key-pair-generator";
import { KeyboardInspector } from "./keyboard-inspector";
import { Lowercase } from "./lowercase";
import { MimeLookup } from "./mime-lookup";
import { MockJson } from "./mock-json";
import { MorseCode } from "./morse-code";
import { NanoidGenerator } from "./nanoid-generator";
import { NumberBaseConverter } from "./number-base-converter";
import { OgImageMaker } from "./og-image-maker";
import { PascalCase } from "./pascal-case";
import { PathCase } from "./path-case";
import { PxRemConverter } from "./px-rem-converter";
import { QueryStringBuilder } from "./query-string-builder";
import { QueryStringParser } from "./query-string-parser";
import { RandomString } from "./random-string";
import { RegexEscape } from "./regex-escape";
import { RegexMatchExtractor } from "./regex-match-extractor";
import { RegexLibrary } from "./regex-library";
import { RegexSplitter } from "./regex-splitter";
import { Rot13 } from "./rot13";
import { RsaKeyGenerator } from "./rsa-key-generator";
import { SecretKeyGenerator } from "./secret-key-generator";
import { SemverCalculator } from "./semver-calculator";
import { SemverParser } from "./semver-parser";
import { SentenceCase } from "./sentence-case";
import { SlugGenerator } from "./slug-generator";
import { SnakeCase } from "./snake-case";
import { SqlFormatter } from "./sql-formatter";
import { SqlInGenerator } from "./sql-in-generator";
import { SqlInsertGenerator } from "./sql-insert-generator";
import { SqlMinifier } from "./sql-minifier";
import { SshKeyGenerator } from "./ssh-key-generator";
import { SubnetCalculator } from "./subnet-calculator";
import { CidrSplitter } from "./cidr-splitter";
import { TabelaAscii } from "./tabela-ascii";
import { AsciiConverter } from "./ascii-converter";
import { BinaryConverter } from "./binary-converter";
import { OctalConverter } from "./octal-converter";
import { CodePointConverter } from "./code-point-converter";
import { TitleCase } from "./title-case";
import { TradutorCodigoBinario } from "./tradutor-codigo-binario";
import { UnicodeInspector } from "./unicode-inspector";
import { UnicodeEscape } from "./unicode-escape";
import { UnixTimestamp } from "./unix-timestamp";
import { Uppercase } from "./uppercase";
import { UrlDecode } from "./url-decode";
import { UrlCodec } from "./url-codec";
import { UrlEncode } from "./url-encode";
import { UrlParser } from "./url-parser";
import { UserAgentInspector } from "./user-agent-inspector";
import { UtmCleaner } from "./utm-cleaner";
import { UtmBuilder } from "./utm-builder";
import { ViewportUnits } from "./viewport-units";
import { WhitespaceVisualizer } from "./whitespace-visualizer";
import { XmlFormatter } from "./xml-formatter";
import { XmlValidator } from "./xml-validator";
import { YamlFormatter } from "./yaml-formatter";

export const desenvolvedorTools = [
  ColorTools,
  RegexTester,
  Base64,
  ContrastChecker,
  DiffChecker,
  GeradorMetaTags,
  HashGenerator,
  JwtDecoder,
  TimestampConverter,
  UrlCleaner,
  UuidGenerator,
  TotpGenerator,
  Tool8pxGrid,
  DotCase,
  AsciiTable,
  AxiosGenerator,
  Base32Encoder,
  Base64Decode,
  Base64Codec,
  BrowserInfo,
  Crc32,
  CamelCase,
  ChmodCalculator,
  CodeToImage,
  ConstantCase,
  ConventionalCommit,
  CronHelper,
  ClampGenerator,
  CssFormatter,
  CssMinifier,
  CssPlayground,
  CurlConverter,
  CurlGenerator,
  FetchGenerator,
  FileHash,
  GitBranchName,
  GitCommands,
  GithubUrlParser,
  GitignoreGenerator,
  GoldenRatio,
  HexDecode,
  HexEncode,
  HexViewer,
  HtmlPlayground,
  HtmlDecode,
  HtmlEncode,
  HtmlFormatter,
  HtmlMinifier,
  HttpClient,
  HttpHeaders,
  HttpStatusCodes,
  HttpieGenerator,
  IpConverter,
  IpRangeCidr,
  Ipv6Calculator,
  JavascriptPlayground,
  JwtGenerator,
  KebabCase,
  KeyPairGenerator,
  KeyboardInspector,
  Lowercase,
  MimeLookup,
  MockJson,
  MorseCode,
  NanoidGenerator,
  NumberBaseConverter,
  OgImageMaker,
  PascalCase,
  PathCase,
  PxRemConverter,
  QueryStringBuilder,
  QueryStringParser,
  RandomString,
  RegexEscape,
  RegexMatchExtractor,
  RegexLibrary,
  RegexSplitter,
  Rot13,
  RsaKeyGenerator,
  SecretKeyGenerator,
  SemverCalculator,
  SemverParser,
  SentenceCase,
  SlugGenerator,
  SnakeCase,
  SqlFormatter,
  SqlInGenerator,
  SqlInsertGenerator,
  SqlMinifier,
  SshKeyGenerator,
  SubnetCalculator,
  CidrSplitter,
  TabelaAscii,
  AsciiConverter,
  BinaryConverter,
  OctalConverter,
  CodePointConverter,
  TitleCase,
  TradutorCodigoBinario,
  UnicodeInspector,
  UnicodeEscape,
  UnixTimestamp,
  Uppercase,
  UrlDecode,
  UrlCodec,
  UrlEncode,
  UrlParser,
  UserAgentInspector,
  UtmCleaner,
  UtmBuilder,
  ViewportUnits,
  WhitespaceVisualizer,
  XmlFormatter,
  XmlValidator,
  YamlFormatter,
];

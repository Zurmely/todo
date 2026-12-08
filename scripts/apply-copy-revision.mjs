import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const manifest = JSON.parse(
  fs.readFileSync(
    "/cursor/stores/bc-86cda1a7-a758-48cf-b855-f9b643883ff4/internal/media-security-negocios-social-tool-manifest.json",
    "utf8",
  ),
);

const { devDescriptions } = JSON.parse(
  fs.readFileSync(path.join(import.meta.dirname, ".copy-revision-cache.json"), "utf8"),
);

const DESCRIPTIONS = {
  "audio-fade-in-out":
    "Aplique fade de entrada e saída em áudio e exporte o arquivo ajustado.",
  "audio-inspector": "Veja duração, canais e metadados básicos do áudio selecionado.",
  "audio-joiner": "Una vários trechos de áudio em uma única faixa na ordem escolhida.",
  "audio-spectrogram":
    "Visualize o espectrograma do áudio para analisar frequências ao longo do tempo.",
  "audio-to-wav-converter":
    "Converta áudio gravado ou importado para WAV com parâmetros de saída.",
  "audio-trimmer": "Recorte início e fim de um áudio e baixe só o trecho necessário.",
  "binaural-beats":
    "Gere tons binaurais com frequências configuráveis para testes de áudio.",
  "change-audio-speed":
    "Altere a velocidade de reprodução do áudio mantendo o tom ou não.",
  "change-audio-volume": "Normalize ou amplie o volume do áudio com controle de ganho.",
  "change-tempo-keep-pitch": "Ajuste o andamento do áudio preservando o tom original.",
  "change-video-speed": "Acelere ou desacelere um vídeo e exporte a nova versão.",
  "compress-video": "Reduza o tamanho do vídeo ajustando resolução e taxa de bits.",
  "crop-video": "Recorte a área visível do vídeo e exporte no formato desejado.",
  "dtmf-tone-generator": "Gere tons DTMF para testes de telefonia e URA.",
  "extract-audio-from-video":
    "Extraia a trilha de áudio de um vídeo em formato exportável.",
  "frequency-sweep":
    "Reproduza varreduras de frequência para testar alto-falantes e equipamentos.",
  "images-to-gif": "Monte um GIF animado a partir de uma sequência de imagens.",
  "normalize-audio": "Nivela picos de volume para deixar o áudio mais uniforme.",
  "pitch-shifter": "Transponha o tom do áudio sem alterar necessariamente a duração.",
  "remove-audio-from-video": "Gere uma versão muda do vídeo removendo a faixa de áudio.",
  "remove-silence":
    "Detecte e corte trechos silenciosos no início, meio ou fim do áudio.",
  "resize-video": "Altere largura e altura do vídeo para outra resolução.",
  "reverse-audio": "Inverta a ordem de reprodução do áudio para efeitos ou análise.",
  "rotate-flip-video": "Gire ou espelhe o vídeo para corrigir orientação.",
  "screen-recorder": "Grave a tela ou uma janela e salve a captura em arquivo de vídeo.",
  "stereo-mono": "Converta áudio estéreo em mono ou duplique mono em dois canais.",
  "trim-video": "Corte início e fim de um vídeo e exporte apenas o intervalo escolhido.",
  "video-converter-webm-mp4":
    "Converta vídeo entre WebM e MP4 conforme o destino de publicação.",
  "video-frame-extractor": "Extraia quadros individuais do vídeo como imagens.",
  "video-metadata": "Liste duração, resolução e demais metadados embutidos no vídeo.",
  "video-thumbnails": "Gere miniaturas em grade a partir de pontos do vídeo.",
  "video-to-gif": "Transforme um trecho de vídeo em GIF animado.",
  "voice-recorder": "Grave voz pelo microfone e baixe o áudio capturado.",
  "waveform-viewer": "Exiba a forma de onda do áudio para revisar cortes e níveis.",
  "webcam-recorder": "Capture vídeo pela webcam e salve o arquivo gravado.",
  "break-even-calculator":
    "Calcule o ponto de equilíbrio entre custos fixos, variáveis e preço de venda.",
  "commission-calculator": "Estime comissões sobre vendas com percentual e base informados.",
  "conversion-rate-calculator":
    "Converta visitas em vendas calculando taxa de conversão e funil básico.",
  "cpc-calculator": "Descubra o custo por clique a partir do investimento e dos cliques.",
  "cpm-calculator": "Calcule CPM com base em impressões e valor gasto em mídia.",
  "credit-note": "Monte nota de crédito com itens e totais e exporte para impressão.",
  "ctr-calculator": "Meça cliques sobre impressões para acompanhar CTR de campanhas.",
  "expense-report": "Organize despesas por período e categoria em relatório exportável.",
  "gerador-de-curriculo":
    "Preencha seções profissionais e gere currículo em layout pronto para PDF.",
  "invoice-generator": "Emita fatura com itens, impostos e totais e baixe o documento.",
  "markup-calculator": "Calcule markup sobre custo para chegar ao preço de venda desejado.",
  "packing-slip": "Liste produtos do envio em romaneio para conferência e entrega.",
  "profit-margin-calculator":
    "Veja margem de lucro bruta e líquida a partir de custo e preço.",
  "proforma-invoice": "Gere fatura proforma para cotações e processos aduaneiros.",
  "purchase-order-generator": "Crie ordem de compra com fornecedor, itens e condições.",
  "quote-estimate-generator":
    "Produza orçamento detalhado com validade e totais para enviar ao cliente.",
  "receipt-generator": "Emita recibo simples com valor, pagador e descrição do serviço.",
  "revenue-calculator": "Projete receita multiplicando preço, volume e período informados.",
  "roas-calculator": "Calcule retorno sobre gasto em anúncios (ROAS) com receita atribuída.",
  "simple-bill-generator": "Gere conta simplificada para cobranças informais entre partes.",
  "timesheet-to-invoice":
    "Transforme horas registradas em fatura com taxa horária e totais.",
  "codificar-md5": "Calcule hash MD5 de texto para checksums legados e testes.",
  "codificar-sha1": "Gere digest SHA-1 de uma string para validações e integrações antigas.",
  "exif-remover": "Remova metadados EXIF de fotos antes de publicar ou compartilhar.",
  "exif-viewer": "Inspecione metadados EXIF de imagens: câmera, data e GPS quando houver.",
  "gerador-de-senha": "Crie senhas aleatórias ajustando tamanho e conjunto de caracteres.",
  "passphrase-generator":
    "Gere frases-senha longas com palavras aleatórias fáceis de memorizar.",
  "pin-generator": "Sorteie PIN numérico com quantidade de dígitos definida por você.",
  "random-base64-key-generator":
    "Gere chaves aleatórias em Base64 para APIs e segredos de teste.",
  "random-hex-generator": "Produza bytes aleatórios em hexadecimal para tokens e salts.",
  "token-inspector": "Decodifique JWT ou token opaco e veja cabeçalho, payload e expiração.",
  "caption-formatter": "Ajuste legendas para redes sociais com quebras e espaçamento legíveis.",
  "gerador-de-nicks": "Sugira apelidos e nicks para jogos, fóruns e perfis online.",
  "hashtag-formatter": "Padronize listas de hashtags com espaços, vírgulas ou quebras de linha.",
  "instagram-post-10801080":
    "Encaixe arte no quadrado 1080×1080 recomendado para feed do Instagram.",
  "instagram-story-10801920":
    "Dimensione criativos para story 1080×1920 em tela cheia vertical.",
  "line-break-formatter":
    "Force quebras de linha em textos para plataformas que colapsam parágrafos.",
  "linkedin-banner-1584396": "Monte banner 1584×396 para capa de perfil no LinkedIn.",
  "linkedin-post-1200627": "Prepare imagem 1200×627 otimizada para posts no LinkedIn.",
  "profile-picture-maker": "Recorte e enquadre foto de perfil com moldura circular ou quadrada.",
  "social-character-counter":
    "Conte caracteres, palavras e linhas para respeitar limites de cada rede.",
  "social-image-maker": "Componha imagem com texto e fundo para publicar em redes sociais.",
  "social-image-resizer": "Redimensione imagens para os formatos mais usados em redes.",
  "thread-splitter": "Divida texto longo em sequência de posts numerados para threads.",
  "x-twitter-header-1500500": "Ajuste capa 1500×500 para perfil no X (Twitter).",
  "x-twitter-post-image-1600900": "Formate imagem 1600×900 para posts no X (Twitter).",
  "youtube-banner-25601440":
    "Prepare arte de canal 2560×1440 com área segura para desktop e mobile.",
  "youtube-thumbnail-1280720": "Dimensione miniatura 1280×720 para vídeos no YouTube.",
};

const catMap = {
  "Mídia": "midia",
  "Negócios": "negocios",
  Social: "social",
  "Segurança": "seguranca",
};

const titlesPt = {
  "invoice-generator": "Gerador de fatura",
  "receipt-generator": "Gerador de recibo",
  "gerador-de-senha": "Gerador de senha",
  "gerador-de-curriculo": "Gerador de currículo",
  "gerador-de-nicks": "Gerador de nicks",
  "social-image-maker": "Criador de imagem para redes sociais",
};

function keywordTerms(slug, category, name) {
  const hints = {
    midia: ["áudio", "vídeo", "converter", "editar", "exportar"],
    negocios: ["empresa", "vendas", "documento", "financeiro"],
    social: ["redes", "post", "legenda", "imagem"],
    seguranca: ["senha", "hash", "token", "chave", "metadados"],
  }[category];
  const extra = [];
  const n = `${name} ${slug}`.toLowerCase();
  if (n.includes("video")) extra.push("vídeo");
  if (n.includes("audio")) extra.push("áudio");
  if (n.includes("gif")) extra.push("gif");
  if (n.includes("invoice") || n.includes("fatura")) extra.push("fatura");
  if (n.includes("calculator")) extra.push("calculadora");
  if (n.includes("instagram")) extra.push("instagram");
  if (n.includes("youtube")) extra.push("youtube");
  if (n.includes("linkedin")) extra.push("linkedin");
  if (n.includes("twitter")) extra.push("twitter");
  if (n.includes("md5") || n.includes("sha")) extra.push("digest");
  if (n.includes("exif")) extra.push("exif", "foto");
  if (n.includes("token")) extra.push("jwt");
  return [...hints, ...extra, "pt-BR"];
}

function patchRegistryFile(filePath, slug, category, title, description, keywords) {
  let src = fs.readFileSync(filePath, "utf8");
  src = src.replace(/description: "[^"]*"/, `description: ${JSON.stringify(description)}`);
  src = src.replace(/keywords: \[[^\]]*\]/, `keywords: ${JSON.stringify(keywords)}`);
  const titleMatch = src.match(/title: (?:"([^"]+)"|titleForSlug\([^)]+\))/);
  if (titleMatch && src.includes(`title: "${titleMatch[1] ?? ""}"`)) {
    // keep existing title string
  }
  fs.writeFileSync(filePath, src);
}

for (const row of manifest) {
  const category = catMap[row.category];
  const slug = row.suggestedSlug;
  if (slug === "password-generator") continue;
  const title = titlesPt[slug] ?? row.name;
  const description = DESCRIPTIONS[slug];
  if (!description) throw new Error(`Missing description for ${slug}`);
  const keywords = keywordTerms(slug, category, row.name);
  const filePath = path.join(root, "src/tools", category, `${slug}.ts`);
  patchRegistryFile(filePath, slug, category, title, description, keywords);
}

// Patch gerador-de-senha keywords only if needed
const geradorSenhaPath = path.join(root, "src/tools/seguranca/gerador-de-senha.ts");
if (fs.existsSync(geradorSenhaPath)) {
  let src = fs.readFileSync(geradorSenhaPath, "utf8");
  if (src.includes("sem enviar")) {
    src = src.replace(/description: "[^"]*"/, `description: ${JSON.stringify(DESCRIPTIONS["gerador-de-senha"])}`);
    fs.writeFileSync(geradorSenhaPath, src);
  }
}

// Update desenvolvedor titles.ts
const descriptionsTs = `/** Per-slug marketing descriptions (pt-BR). */
export const DESCRIPTION_PT: Record<string, string> = ${JSON.stringify(devDescriptions, null, 2)
  .replace(/"([^"]+)":/g, '"$1":')};
`;

const titlesPath = path.join(root, "src/lib/desenvolvedor/titles.ts");
let titlesSrc = fs.readFileSync(titlesPath, "utf8");
if (!titlesSrc.includes("DESCRIPTION_PT")) {
  titlesSrc = titlesSrc.replace(
    "export function descriptionForSlug",
    `${descriptionsTs}\nexport function descriptionForSlug`,
  );
}
titlesSrc = titlesSrc.replace(
  /export function descriptionForSlug[\s\S]*?^}/m,
  `export function descriptionForSlug(slug: string, name: string): string {
  return DESCRIPTION_PT[slug] ?? \`\${titleForSlug(slug, name)} com resultado imediato no navegador.\`;
}`,
);
titlesSrc = titlesSrc.replace(
  /export function keywordsForSlug[\s\S]*?^}/m,
  `export function keywordsForSlug(slug: string, name: string): string[] {
  const { buildKeywords } = require("@/lib/copy/keywords") as typeof import("@/lib/copy/keywords");
  const title = titleForSlug(slug, name);
  const terms: string[] = [];
  const lower = name.toLowerCase();
  if (lower.includes("json")) terms.push("json");
  if (lower.includes("sql")) terms.push("sql");
  if (lower.includes("url")) terms.push("url");
  if (lower.includes("regex")) terms.push("expressão regular", "padrão");
  if (lower.includes("base64")) terms.push("codificar", "binário");
  if (lower.includes("jwt")) terms.push("token", "autenticação");
  if (lower.includes("uuid")) terms.push("identificador", "aleatório");
  if (lower.includes("hash")) terms.push("digest", "integridade");
  if (lower.includes("ip") || lower.includes("cidr")) terms.push("rede", "ipv4");
  if (lower.includes("css")) terms.push("estilo", "front-end");
  if (lower.includes("html")) terms.push("marcação", "front-end");
  if (lower.includes("git")) terms.push("versionamento", "repositório");
  if (terms.length === 0) terms.push("utilitário", "desenvolvimento", "código");
  return buildKeywords({ title, terms });
}`,
);

// Use ESM import instead of require for TS
titlesSrc = titlesSrc.replace(
  `  const { buildKeywords } = require("@/lib/copy/keywords") as typeof import("@/lib/copy/keywords");`,
  "",
);
if (!titlesSrc.includes('import { buildKeywords }')) {
  titlesSrc = `import { buildKeywords } from "@/lib/copy/keywords";\n\n${titlesSrc}`;
}

fs.writeFileSync(titlesPath, titlesSrc);

console.log("Copy revision applied.");
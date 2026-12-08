/**
 * One-off copy revision for Brasil, Texto, Utilidades, Matemática registries.
 * Run from repo root: node scripts/copy-revision-four-categories.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function norm(s) {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim();
}

/** @type {Record<string, { description: string; keywords: string[] }>} */
const BRASIL_COPY = {
  "pix-payload-qr": {
    description:
      "Monte payload PIX e QR no padrão BR Code a partir de chave, valor e descrição.",
    keywords: ["pix", "br code", "qr", "copia e cola", "cobrança"],
  },
  "boleto-linha-digitavel": {
    description:
      "Gere linha digitável e código de barras de boleto a partir dos campos bancários.",
    keywords: ["boleto", "linha digitável", "código de barras", "ficha"],
  },
  "gerador-cpf": {
    description:
      "Gere CPF com máscara e dígitos verificadores válidos para testes de software e protótipos.",
    keywords: ["cpf", "documento", "checksum", "máscara", "teste", "cadastro"],
  },
  "validador-cpf": {
    description:
      "Confira dígitos verificadores de CPF antes de gravar em formulários ou bases de teste.",
    keywords: ["cpf", "validar", "checksum", "dígito verificador", "cadastro"],
  },
  "gerador-cnpj": {
    description:
      "Gere CNPJ com máscara e dígitos verificadores válidos para testes e protótipos empresariais.",
    keywords: ["cnpj", "empresa", "checksum", "máscara", "teste", "pj"],
  },
  "validador-cnpj": {
    description:
      "Valide CNPJ pelo cálculo local dos dígitos verificadores.",
    keywords: ["cnpj", "validar", "checksum", "pj", "cadastro"],
  },
  "cnpj-alfanumerico": {
    description:
      "Simule CNPJ alfanumérico conforme IN RFB 2.229/2024 para testes de sistemas futuros.",
    keywords: ["cnpj alfanumérico", "in rfb", "empresa", "simulação", "pj"],
  },
  "gerador-rg": {
    description:
      "Gere números de RG com formato e checksum para cenários de teste de cadastro.",
    keywords: ["rg", "identidade", "documento", "checksum", "teste"],
  },
  "validador-rg": {
    description: "Verifique formato e checksum de RG informado.",
    keywords: ["rg", "validar", "identidade", "checksum"],
  },
  "gerador-cnh": {
    description:
      "Gere CNH fictícia com dígitos coerentes para testes de formulários de trânsito.",
    keywords: ["cnh", "habilitação", "documento", "teste", "detran"],
  },
  "validador-cnh": {
    description: "Valide estrutura e checksum de número de CNH.",
    keywords: ["cnh", "validar", "habilitação", "checksum"],
  },
  "gerador-pis-pasep": {
    description:
      "Gere PIS/PASEP válidos por dígito verificador para massa de dados de RH.",
    keywords: ["pis", "pasep", "trabalhador", "checksum", "teste"],
  },
  "validador-pis-pasep": {
    description: "Confira dígitos verificadores de PIS ou PASEP.",
    keywords: ["pis", "pasep", "validar", "checksum"],
  },
  "gerador-titulo-eleitor": {
    description:
      "Gere título de eleitor com dígitos verificadores para testes eleitorais em software.",
    keywords: ["título de eleitor", "eleição", "documento", "teste"],
  },
  "validador-titulo-eleitor": {
    description: "Valide título de eleitor pelo checksum local.",
    keywords: ["título de eleitor", "validar", "eleição", "checksum"],
  },
  "gerador-certidoes": {
    description:
      "Gere números de certidão civil com formato válido para protótipos de cartório.",
    keywords: ["certidão", "civil", "documento", "teste", "cartório"],
  },
  "validador-certidoes": {
    description: "Verifique checksum de certidões civis informadas.",
    keywords: ["certidão", "validar", "civil", "checksum"],
  },
  "gerador-inscricao-estadual": {
    description:
      "Gere Inscrição Estadual (IE) por UF para testes de cadastro fiscal de empresas.",
    keywords: ["inscrição estadual", "ie", "uf", "fiscal", "teste"],
  },
  "validador-inscricao-estadual": {
    description: "Valide IE conforme regras da UF selecionada.",
    keywords: ["inscrição estadual", "ie", "validar", "uf", "fiscal"],
  },
  "gerador-empresas": {
    description:
      "Monte perfis de empresa (razão, CNPJ e IE) para cenários de teste integrados.",
    keywords: ["empresa", "razão social", "cnpj", "massa de dados", "teste"],
  },
  "gerador-conta-bancaria": {
    description:
      "Gere agência, conta e dígito bancário fictícios para testes de pagamento.",
    keywords: ["conta bancária", "agência", "banco", "dígito", "teste"],
  },
  "validador-conta-bancaria": {
    description: "Valide dígito verificador de conta bancária informada.",
    keywords: ["conta bancária", "validar", "agência", "dígito"],
  },
  "consulta-numero-banco": {
    description:
      "Identifique o banco pelo código COMPE ou ISPB em tabela local.",
    keywords: ["banco", "compe", "ispb", "código", "febraban"],
  },
  "gerador-placa-veiculos": {
    description:
      "Gere placas Mercosul e modelo antigo para testes de frota e estacionamento.",
    keywords: ["placa", "mercosul", "veículo", "detran", "teste"],
  },
  "validador-placa-mercosul": {
    description: "Confira formato de placa Mercosul ou padrão antigo.",
    keywords: ["placa", "mercosul", "validar", "veículo"],
  },
  "gerador-renavam": {
    description:
      "Gere RENAVAM com dígito verificador para testes de veículos.",
    keywords: ["renavam", "veículo", "detran", "checksum", "teste"],
  },
  "validador-renavam": {
    description: "Valide RENAVAM pelo dígito verificador.",
    keywords: ["renavam", "validar", "veículo", "checksum"],
  },
  "gerador-veiculos": {
    description:
      "Monte registro de veículo (placa, RENAVAM, modelo) para massa de testes.",
    keywords: ["veículo", "frota", "renavam", "placa", "teste"],
  },
  "calculo-ferias": {
    description:
      "Estime valor de férias com abono e adicionais conforme entradas salariais.",
    keywords: ["férias", "abono", "clt", "salário", "rh"],
  },
  "calculadora-rescisao": {
    description:
      "Calcule verbas de rescisão CLT com base em salário, tempo e motivo.",
    keywords: ["rescisão", "demissão", "clt", "verbas", "rh"],
  },
  "calculadora-clt": {
    description:
      "Simule encargos e bases CLT a partir do salário bruto informado.",
    keywords: ["clt", "salário", "encargos", "trabalhista", "rh"],
  },
  "calculadora-fgts": {
    description:
      "Projete saldo e depósitos de FGTS com base no salário e tempo de serviço.",
    keywords: ["fgts", "salário", "depósito", "trabalhista", "rh"],
  },
  "salario-liquido": {
    description:
      "Estime salário líquido com INSS, IRRF e descontos informados.",
    keywords: ["salário líquido", "inss", "irrf", "holerite", "contracheque"],
  },
  "simples-nacional": {
    description:
      "Estime alíquota do Simples Nacional por faixa de receita bruta anual.",
    keywords: ["simples nacional", "das", "alíquota", "mei", "fiscal"],
  },
  "consulta-cep": {
    description:
      "Formate CEP e consulte endereço de demonstração para protótipos de checkout.",
    keywords: ["cep", "endereço", "logradouro", "formatação", "correios"],
  },
  "gerador-cep": {
    description:
      "Gere CEPs válidos por região para testes de entrega e cadastro.",
    keywords: ["cep", "endereço", "gerar", "teste", "logística"],
  },
  "contrato-social": {
    description:
      "Preencha modelo de contrato social com placeholders editáveis para rascunhos.",
    keywords: ["contrato social", "empresa", "modelo", "jurídico", "sociedade"],
  },
  "validador-chave-nfe": {
    description: "Valide chave de acesso de NF-e (44 dígitos) e extraia UF e série.",
    keywords: ["nf-e", "chave de acesso", "nota fiscal", "validar", "sefaz"],
  },
  "gerador-cartao-credito": {
    description:
      "Gere números de cartão de teste (Luhn) para gateways e checkout.",
    keywords: ["cartão", "luhn", "teste", "pagamento", "checkout"],
  },
  "validador-cartao-credito": {
    description: "Verifique número de cartão pelo algoritmo de Luhn.",
    keywords: ["cartão", "luhn", "validar", "pagamento", "bandeira"],
  },
  "gerador-pessoas": {
    description:
      "Monte perfis de pessoa (nome, documentos e endereço) para massa de testes.",
    keywords: ["pessoa", "cadastro", "massa de dados", "cpf", "teste"],
  },
};

/** @type {Record<string, { description?: string; keywords?: string[] }>} */
const MATE_COPY = {
  "area-circulo": {
    description: "Informe o raio e calcule a área do círculo (πr²).",
    keywords: ["área", "círculo", "raio", "geometria", "π"],
  },
  "area-coroa-circular": {
    description: "Calcule a área entre dois círculos concêntricos (coroa circular).",
    keywords: ["coroa circular", "área", "raio", "geometria"],
  },
  "area-elipse": {
    description: "Obtenha a área da elipse a partir dos semi-eixos maior e menor.",
    keywords: ["elipse", "área", "semi-eixo", "geometria"],
  },
  "area-hexagono": {
    description: "Calcule a área de hexágono regular pelo lado ou apótema.",
    keywords: ["hexágono", "área", "polígono", "geometria"],
  },
  "area-losango": {
    description: "Informe diagonais do losango e veja a área resultante.",
    keywords: ["losango", "área", "diagonal", "geometria"],
  },
  "area-paralelogramo": {
    description: "Calcule a área do paralelogramo com base e altura.",
    keywords: ["paralelogramo", "área", "base", "altura"],
  },
  "area-pentagono": {
    description: "Área de pentágono regular a partir do lado informado.",
    keywords: ["pentágono", "área", "polígono", "geometria"],
  },
  "area-poligono-regular": {
    description: "Área de polígono regular pelo número de lados e comprimento do lado.",
    keywords: ["polígono", "área", "lados", "geometria"],
  },
  "area-quadrado": {
    description: "Calcule a área do quadrado pelo lado.",
    keywords: ["quadrado", "área", "lado", "geometria"],
  },
  "area-retangulo": {
    description: "Informe base e altura para obter a área do retângulo.",
    keywords: ["retângulo", "área", "base", "altura"],
  },
  "area-setor-circular": {
    description: "Área de setor circular a partir do raio e do ângulo em graus.",
    keywords: ["setor circular", "área", "ângulo", "raio"],
  },
  "area-trapezio": {
    description: "Calcule a área do trapézio com bases paralelas e altura.",
    keywords: ["trapézio", "área", "bases", "altura"],
  },
  "area-triangulo": {
    description: "Área do triângulo pela base e altura ou por três lados (Heron).",
    keywords: ["triângulo", "área", "heron", "geometria"],
  },
  "calculadora-porcentagem": {
    description: "Calcule acréscimos, descontos e frações percentuais entre dois valores.",
    keywords: ["porcentagem", "desconto", "acréscimo", "proporção"],
  },
  "conversor-numeros-romanos": {
    description: "Converta números arábicos para algarismos romanos e vice-versa.",
    keywords: ["romanos", "algarismos", "converter", "latim"],
  },
  "fatorar-numero": {
    description: "Decomponha um inteiro em fatores primos.",
    keywords: ["fatoração", "primos", "decomposição", "matemática"],
  },
  "mdc": {
    description: "Máximo divisor comum (MDC) de dois ou mais inteiros.",
    keywords: ["mdc", "mmc", "divisor comum", "aritmética"],
  },
  "mmc": {
    description: "Mínimo múltiplo comum (MMC) de dois ou mais inteiros.",
    keywords: ["mmc", "mdc", "múltiplo comum", "aritmética"],
  },
  "regra-de-3-simples": {
    description: "Resolva proporção direta ou inversa com três valores conhecidos.",
    keywords: ["regra de três", "proporção", "razão", "escala"],
  },
  "resto-divisao": {
    description: "Calcule o resto (módulo) da divisão entre inteiros.",
    keywords: ["módulo", "resto", "divisão", "aritmética"],
  },
};

/** @type {Record<string, string>} */
const TEXTO_DESC_OVERRIDES = {
  "corretor-ortografico":
    "Edite texto com verificação ortográfica integrada ao navegador.",
  "encrypt-text":
    "Aplique cifra ROT13 reversível para brincadeiras e exemplos didáticos.",
  "gerador-letras-diferentes":
    "Transforme texto em estilos Unicode para apelidos e títulos chamativos.",
  "gerador-nomes":
    "Gere pares de nome e sobrenome brasileiros para protótipos e testes de interface.",
  "line-numbers":
    "Adicione ou remova numeração nas linhas do seu texto.",
  "numero-por-extenso":
    "Escreva números inteiros em português até 999.999.",
  "sentence-counter":
    "Conte frases, comprimento médio e densidade do texto.",
  "paragraph-counter":
    "Conte parágrafos e blocos separados por linhas em branco.",
  "shuffle-lines": "Embaralhe a ordem das linhas do texto de forma aleatória.",
};

/** @type {Record<string, string>} */
const UTIL_DESC_OVERRIDES = {
  "meu-ip":
    "Veja dados de rede disponíveis neste navegador (interface e IP local quando exposto).",
  "random-name-generator":
    "Gere nomes brasileiros aleatórios para testes de cadastro e mocks.",
  "qr-generator":
    "Crie QR Codes para links, texto, Wi-Fi e contatos (vCard) em PNG ou SVG.",
  "factorial-calculator":
    "Calcule o fatorial n! para inteiros a partir de zero.",
};

const DESC_STRIP_RE =
  /\s*(?:Processamento 100% no navegador\.?|Tudo no navegador, sem enviar dados\.?|,?\s*100% no navegador\.?|,?\s*no cliente\.?|100% no cliente\.?|\(sem enviar ao servidor\))/gi;

function stripBoilerplate(desc) {
  return desc.replace(DESC_STRIP_RE, "").replace(/\s{2,}/g, " ").trim();
}

function replaceDescriptionBlock(source, newDesc) {
  const escaped = newDesc.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  if (/description:\s*"/.test(source)) {
    return source.replace(/description:\s*"[^"]*"/, `description: "${escaped}"`);
  }
  if (/description:\s*\n\s*"/.test(source)) {
    return source.replace(
      /description:\s*\n\s*"[^"]*"/,
      `description:\n    "${escaped}"`,
    );
  }
  return source;
}

function replaceKeywordsBlock(source, keywords) {
  const inner = keywords.map((k) => `"${k.replace(/"/g, '\\"')}"`).join(",");
  return source.replace(/keywords:\s*\[[^\]]*\]/, `keywords: [${inner}]`);
}

function filterKeywords(title, keywords) {
  const nt = norm(title);
  const seen = new Set();
  return keywords.filter((k) => {
    const nk = norm(k);
    if (nk === nt || seen.has(nk)) return false;
    seen.add(nk);
    return true;
  });
}

function patchFile(category, filename) {
  const filePath = path.join(ROOT, "src/tools", category, filename);
  let source = fs.readFileSync(filePath, "utf8");
  const slug = filename.replace(/\.ts$/, "");
  const titleMatch = source.match(/title:\s*"([^"]+)"/);
  const title = titleMatch?.[1];
  if (!title) return false;

  let descMatch = source.match(/description:\s*"([^"]+)"/);
  if (!descMatch) {
    descMatch = source.match(/description:\s*\n\s*"([^"]+)"/);
  }
  const kwMatch = source.match(/keywords:\s*\[([^\]]+)\]/);
  let keywords = kwMatch
    ? kwMatch[1]
        .split(",")
        .map((x) => x.trim().replace(/^["']|["']$/g, ""))
    : [];

  let description = descMatch?.[1] ?? "";
  let changed = false;

  if (category === "brasil" && BRASIL_COPY[slug]) {
    const next = BRASIL_COPY[slug];
    if (description !== next.description) {
      description = next.description;
      changed = true;
    }
    const fk = filterKeywords(title, next.keywords);
    if (JSON.stringify(keywords) !== JSON.stringify(fk)) {
      keywords = fk;
      changed = true;
    }
  } else if (category === "matematica" && MATE_COPY[slug]) {
    const next = MATE_COPY[slug];
    if (next.description && description !== next.description) {
      description = next.description;
      changed = true;
    }
    if (next.keywords) {
      const fk = filterKeywords(title, next.keywords);
      if (JSON.stringify(keywords) !== JSON.stringify(fk)) {
        keywords = fk;
        changed = true;
      }
    }
  } else if (category === "texto" || category === "utilidades") {
    const overrides =
      category === "texto" ? TEXTO_DESC_OVERRIDES : UTIL_DESC_OVERRIDES;
    const stripped = stripBoilerplate(description);
    description = overrides[slug] ?? stripped;
    if (description !== descMatch?.[1]) changed = true;
    const fk = filterKeywords(title, keywords);
    if (JSON.stringify(keywords) !== JSON.stringify(fk)) {
      keywords = fk;
      changed = true;
    }
  }

  if (!changed) return false;
  source = replaceDescriptionBlock(source, description);
  if (keywords.length) source = replaceKeywordsBlock(source, keywords);
  fs.writeFileSync(filePath, source);
  return true;
}

const categories = ["brasil", "texto", "utilidades", "matematica"];
let total = 0;
for (const cat of categories) {
  const dir = path.join(ROOT, "src/tools", cat);
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".ts"))) {
    if (patchFile(cat, f)) {
      total++;
      console.log("updated", `${cat}/${f}`);
    }
  }
}
console.log("done", total, "files");
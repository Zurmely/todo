import type { CategoryId } from "@/tools/types";
import { toolsIn } from "@/tools";

export type Category = {
  id: CategoryId;
  label: string;
  slug: CategoryId;
  description: string;
};

export const categories: Category[] = [
  {
    id: "brasil",
    label: "Brasil",
    slug: "brasil",
    description: "CPF, CNPJ, PIX, boleto e outros documentos fictícios para teste.",
  },
  {
    id: "imagens",
    label: "Imagens",
    slug: "imagens",
    description: "Comprimir, converter e editar fotos e ilustrações.",
  },
  {
    id: "pdf",
    label: "PDF",
    slug: "pdf",
    description: "Juntar, dividir, converter e revisar documentos PDF.",
  },
  {
    id: "dados",
    label: "Dados",
    slug: "dados",
    description: "Trabalhe com CSV, JSON, YAML e estatísticas em tabelas.",
  },
  {
    id: "desenvolvedor",
    label: "Desenvolvedor",
    slug: "desenvolvedor",
    description: "Encoders, formatadores e utilitários para quem programa.",
  },
  {
    id: "texto",
    label: "Texto",
    slug: "texto",
    description: "Contar, converter e transformar texto em português.",
  },
  {
    id: "design",
    label: "Design",
    slug: "design",
    description: "Cores, tipografia e snippets CSS para interfaces.",
  },
  {
    id: "arquivos",
    label: "Arquivos",
    slug: "arquivos",
    description: "Inspecionar, compactar e comparar arquivos diversos.",
  },
  {
    id: "utilidades",
    label: "Utilidades",
    slug: "utilidades",
    description: "QR Code, timers e atalhos do dia a dia.",
  },
  {
    id: "negocios",
    label: "Negócios",
    slug: "negocios",
    description: "Recibos, notas e contas para o cotidiano brasileiro.",
  },
  {
    id: "social",
    label: "Social",
    slug: "social",
    description: "Formatar legendas, imagens e contadores de caracteres.",
  },
  {
    id: "seguranca",
    label: "Segurança",
    slug: "seguranca",
    description: "Senhas, tokens e hashes com parâmetros sob seu controle.",
  },
  {
    id: "midia",
    label: "Mídia",
    slug: "midia",
    description: "Áudio e vídeo cortados e convertidos no cliente.",
  },
  {
    id: "matematica",
    label: "Matemática",
    slug: "matematica",
    description: "Calculadoras e conversões com locale pt-BR.",
  },
];

export const categoryIds = categories.map((category) => category.id);

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function categoryPath(slug: CategoryId): string {
  return `/${slug}`;
}

export function categoryCount(slug: CategoryId): number {
  return toolsIn(slug).length;
}

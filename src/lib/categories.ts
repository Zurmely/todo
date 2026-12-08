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
    description: "CPF, CNPJ, PIX, boleto e documentos brasileiros.",
  },
  {
    id: "imagens",
    label: "Imagens",
    slug: "imagens",
    description: "Deixar fotos mais leves, converter e editar.",
  },
  {
    id: "pdf",
    label: "PDF",
    slug: "pdf",
    description: "Juntar, separar, converter e conferir PDFs.",
  },
  {
    id: "dados",
    label: "Dados",
    slug: "dados",
    description: "Planilhas e tabelas para conferir, juntar e baixar.",
  },
  {
    id: "desenvolvedor",
    label: "Desenvolvedor",
    slug: "desenvolvedor",
    description: "Formatar, converter e testar código.",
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
    description: "Cores, letras e medidas para telas.",
  },
  {
    id: "arquivos",
    label: "Arquivos",
    slug: "arquivos",
    description: "Ver, compactar e comparar arquivos.",
  },
  {
    id: "utilidades",
    label: "Utilidades",
    slug: "utilidades",
    description: "QR Code, alarmes e contas do dia a dia.",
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
    description: "Gere senhas e códigos, e copie quando estiver pronto.",
  },
  {
    id: "midia",
    label: "Mídia",
    slug: "midia",
    description: "Cortar, juntar e converter áudio e vídeo.",
  },
  {
    id: "matematica",
    label: "Matemática",
    slug: "matematica",
    description: "Calculadoras e conversões em reais e em português.",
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

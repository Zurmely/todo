export const ptBR = {
  siteName: "Ferramentas",
  tagline: "Ferramentas online que rodam no seu navegador.",
  localFirst: "Nada é enviado a um servidor.",
  processedInBrowser: "Processado neste navegador. O arquivo não sai do dispositivo.",
  skipToContent: "Ir para o conteúdo",
  search: {
    placeholder: "Buscar ferramentas…",
    shortcut: "Buscar",
    empty: "Nenhuma ferramenta encontrada.",
    groupCategories: "Categorias",
    open: "Abrir busca",
  },
  nav: {
    home: "Início",
    categories: "Categorias",
    menu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  theme: {
    toggle: "Alternar tema",
    light: "Claro",
    dark: "Escuro",
  },
  footer: {
    privacy: "Privacidade",
    terms: "Termos",
    about: "Sobre",
    localNotice: "Arquivos e documentos gerados ficam só no seu dispositivo.",
  },
  home: {
    title: "Ferramentas no navegador",
    hero: "Solte um arquivo ou busque uma ferramenta. O processamento acontece aqui, sem upload.",
    ctaPrivacy: "Leia como a privacidade funciona",
    dropHint: "Solte um arquivo para ver categorias sugeridas",
    mostUsed: "Mais usadas",
    mostUsedEmpty: "As ferramentas mais usadas aparecem aqui quando o catálogo for publicado.",
    brasilShortcuts: "Atalhos Brasil",
    categories: "Categorias",
    recent: "Recentes neste dispositivo",
    recentEmpty: "Arquivos que você abrir nas ferramentas aparecem aqui. Só o nome e a miniatura ficam salvos neste navegador.",
    recentClear: "Limpar recentes",
    toolsCount: (n: number) =>
      n === 1 ? "1 ferramenta" : `${n} ferramentas`,
  },
  category: {
    empty: "Nenhuma ferramenta nesta categoria ainda.",
    filter: "Filtrar por nome",
    featured: "Em destaque",
    all: "Todas",
  },
  tool: {
    backToCategory: "Voltar à categoria",
    related: "Ferramentas relacionadas",
    download: "Baixar",
    copy: "Copiar",
    copied: "Copiado",
    copyFailed: "Não foi possível copiar. Permita a área de transferência e tente de novo.",
    emptyInput: "Escolha um arquivo para começar.",
    done: "Download iniciado.",
    error: "Não foi possível processar esta imagem.",
    localNotice:
      "Processado neste navegador. O arquivo não sai do dispositivo.",
  },
  files: {
    drop: "Solte o arquivo aqui",
    orBrowse: "ou escolha no dispositivo",
    browse: "Escolher arquivo",
    tooLarge: "Arquivo grande demais para processar neste navegador.",
    invalidType: "Tipo de arquivo não aceito nesta ferramenta.",
    readFailed: "Não foi possível ler o arquivo.",
  },
  offline: {
    ready: "Disponível offline nas páginas já visitadas.",
  },
  sponsors: {
    home: "Patrocinadores",
    tool: "Patrocínio",
    placeholder: "Espaço para patrocínio. Anúncios não leem seus arquivos.",
  },
  notFound: {
    title: "Página não encontrada",
    body: "Essa rota não existe. Volte ao início ou busque uma ferramenta.",
    home: "Ir para o início",
  },
  legal: {
    privacyTitle: "Privacidade",
    termsTitle: "Termos de uso",
    aboutTitle: "Sobre",
  },
  brasilDisclaimer:
    "Números gerados são aleatórios e só passam na verificação de dígitos para testes de software. Não são registros civis reais.",
} as const;

export type Messages = typeof ptBR;

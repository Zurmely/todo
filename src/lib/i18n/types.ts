import type { CategoryId } from "@/tools/types";

export type SharedMessages = {
  siteName: string;
  tagline: string;
  localFirst: string;
  processedInBrowser: string;
  skipToContent: string;
  language: string;
  search: {
    placeholder: string;
    shortcut: string;
    empty: string;
    groupCategories: string;
    open: string;
  };
  nav: {
    home: string;
    categories: string;
    menu: string;
    closeMenu: string;
  };
  theme: {
    toggle: string;
    light: string;
    dark: string;
  };
  footer: {
    privacy: string;
    terms: string;
    about: string;
    localNotice: string;
  };
  home: {
    title: string;
    hero: string;
    ctaPrivacy: string;
    dropHint: string;
    mostUsed: string;
    mostUsedEmpty: string;
    brasilShortcuts: string;
    categories: string;
    recent: string;
    recentEmpty: string;
    recentClear: string;
    toolsCountOne: string;
    toolsCountOther: string;
  };
  category: {
    empty: string;
    filter: string;
    filterHintWhenSectioned: string;
    featured: string;
    all: string;
  };
  tool: {
    backToCategory: string;
    related: string;
    download: string;
    copy: string;
    copied: string;
    copyFailed: string;
    emptyInput: string;
    done: string;
    error: string;
    localNotice: string;
    loading: string;
    missing: string;
    loadFailed: string;
    featured: string;
    limitationsTitle: string;
  };
  files: {
    drop: string;
    orBrowse: string;
    browse: string;
    tooLarge: string;
    invalidType: string;
    readFailed: string;
  };
  offline: {
    ready: string;
  };
  sponsors: {
    home: string;
    tool: string;
    placeholder: string;
  };
  notFound: {
    title: string;
    body: string;
    home: string;
  };
  legal: {
    privacyTitle: string;
    privacyDescription: string;
    termsTitle: string;
    termsDescription: string;
    aboutTitle: string;
  };
  brasilLimitations: string[];
};

export type CategoryCopy = {
  label: string;
  description: string;
  /** Localized section headings for category tool groups (e.g. areas → Áreas). */
  sections?: Record<string, string>;
};

export type CategoryCopyMap = Partial<Record<CategoryId, CategoryCopy>>;

export type ToolCopy = {
  title?: string;
  /** Short title on category/search cards when a section heading carries the shared word. */
  cardTitle?: string;
  description?: string;
  limitations?: string[];
};

export type ToolCopyMap = Record<string, ToolCopy>;

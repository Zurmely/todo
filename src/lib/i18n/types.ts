import type { CategoryId } from "@/tools/types";

export type SharedMessages = {
  siteName: string;
  tagline: string;
  localFirst: string;
  processedInBrowser: string;
  skipToContent: string;
  language: string;
  breadcrumb: string;
  search: {
    placeholder: string;
    shortcut: string;
    description: string;
    empty: string;
    emptyTitle: string;
    emptyHint: string;
    browseHint: string;
    suggestions: string;
    clear: string;
    groupCategories: string;
    popular: string;
    open: string;
    results: string;
  };
  searchSuggestions: { label: string; query: string }[];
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
    copyright: string;
  };
  home: {
    title: string;
    hero: string;
    ctaPrivacy: string;
    ctaSearch: string;
    searchHint: string;
    dropHint: string;
    mostUsed: string;
    mostUsedEmpty: string;
    brasilShortcuts: string;
    categories: string;
    catalogSizeOne: string;
    catalogSizeOther: string;
    recent: string;
    recentEmpty: string;
    recentClear: string;
    toolsCountOne: string;
    toolsCountOther: string;
  };
  category: {
    empty: string;
    emptyFilter: string;
    filter: string;
    filterHintWhenSectioned: string;
    filterClear: string;
    filterCountSameOne: string;
    filterCountSameOther: string;
    filterCountPartial: string;
    featured: string;
    all: string;
  };
  tool: {
    localBadge: string;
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
  sponsors: {
    home: string;
    tool: string;
    placeholder: string;
  };
  notFound: {
    title: string;
    body: string;
    home: string;
    search: string;
  };
  legal: {
    privacyTitle: string;
    privacyDescription: string;
    termsTitle: string;
    termsDescription: string;
    aboutTitle: string;
  };
  brasilLimitations: string[];
  audience: {
    chromeLabel: string;
    chromeDescription: string;
    chromeUnset: string;
    onboardingTitle: string;
    onboardingSubtitle: string;
    skip: string;
    developer: string;
    designer: string;
    student: string;
    business: string;
    creator: string;
  };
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
